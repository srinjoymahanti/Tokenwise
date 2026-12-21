import {
  findModel,
  modelPricing,
  type ModelPricing
} from "../data/modelPricing.js";

import {
  meetsQualityRequirement
} from "../data/modelQuality.js";

import type {
  ExtractedWorkload
} from "../schemas/workload.schema.js";

const MILLION = 1_000_000;
const COMMITTED_DISCOUNT = 0.20;

// Assumption: 70% of requests are easy enough
// to be considered for routing.
// This is not a measured production value.
const ROUTING_PERCENT = 70;

// Assumption: 80% of otherwise eligible repeated
// prefixes result in cache hits.
const CACHE_HIT_RATE = 0.80;

export type StrategyType =
  | "keep-current"
  | "downgrade"
  | "routing";

interface Allocation {
  model: ModelPricing;
  fraction: number;
}

export interface SavingsBreakdown {
  modelStrategy: number;
  caching: number;
  batch: number;
  committedCapacity: number;
}

export interface StrategyResult {
  strategy: StrategyType;
  modelId: string;
  modelName: string;

  secondaryModelId?: string;
  routingPercent?: number;

  monthlyCost: number;
  monthlySavings: number;

  qualityVerified: boolean;
}

export interface UnifiedAnalysis {
  workloadId: string;
  workloadName: string;

  currentModel: string;
  recommendedModel: string;

  strategy: StrategyType;
  strategyEvidence: "provisional" | "current-model";

  currentMonthlyCost: number;
  optimizedMonthlyCost: number;

  monthlySavings: number;
  annualSavings: number;
  savingsPercentage: number;

  savings: SavingsBreakdown;

  topThreeOptions: StrategyResult[];

  assumptions: string[];
}

function costForFraction(
  workload: ExtractedWorkload,
  model: ModelPricing,
  fraction: number
): number {

  const inputTokens =
    workload.requestsPerMonth *
    workload.inputTokens *
    fraction;

  const outputTokens =
    workload.requestsPerMonth *
    workload.outputTokens *
    fraction;

  return (
    (inputTokens / MILLION) * model.inputPrice +
    (outputTokens / MILLION) * model.outputPrice
  );
}

function totalBaseCost(
  workload: ExtractedWorkload,
  allocations: Allocation[]
): number {

  return allocations.reduce(
    (sum, allocation) =>
      sum +
      costForFraction(
        workload,
        allocation.model,
        allocation.fraction
      ),
    0
  );
}

function calculateCachedAllocationCost(
  workload: ExtractedWorkload,
  allocation: Allocation
): number {

  const { model, fraction } = allocation;

  const originalCost =
    costForFraction(workload, model, fraction);

  if (model.cachedInputPrice === undefined) {
    return originalCost;
  }

  const inputTokens =
    workload.requestsPerMonth *
    workload.inputTokens *
    fraction;

  const outputTokens =
    workload.requestsPerMonth *
    workload.outputTokens *
    fraction;

  const repeatedFraction =
    workload.repeatedPrefixPercent / 100;

  const eligibleTokens =
    inputTokens * repeatedFraction;

  const cacheHitTokens =
    eligibleTokens * CACHE_HIT_RATE;

  const cacheWriteTokens =
    eligibleTokens - cacheHitTokens;

  const regularTokens =
    inputTokens - eligibleTokens;

  const writePrice =
    model.cacheWritePrice ?? model.inputPrice;

  const inputCost =
    (regularTokens / MILLION) * model.inputPrice +
    (cacheHitTokens / MILLION) * model.cachedInputPrice +
    (cacheWriteTokens / MILLION) * writePrice;

  const outputCost =
    (outputTokens / MILLION) * model.outputPrice;

  return inputCost + outputCost;
}

function totalCachedCost(
  workload: ExtractedWorkload,
  allocations: Allocation[]
): number {

  return allocations.reduce(
    (sum, allocation) =>
      sum +
      calculateCachedAllocationCost(
        workload,
        allocation
      ),
    0
  );
}

function totalBatchedCost(
  workload: ExtractedWorkload,
  allocations: Allocation[]
): number {

  const eligibleFraction =
    workload.batchEligiblePercent / 100;

  return allocations.reduce((sum, allocation) => {

    const cachedCost =
      calculateCachedAllocationCost(
        workload,
        allocation
      );

    const discount =
      allocation.model.batchDiscount ?? 0;

    // Batch applies to only the eligible share
    // of this allocation's post-caching cost.
    return sum +
      cachedCost * (1 - eligibleFraction * discount);

  }, 0);
}

function getAllocations(
  current: ModelPricing,
  alternative: ModelPricing | null,
  strategy: StrategyType
): Allocation[] {

  if (!alternative || strategy === "keep-current") {
    return [{
      model: current,
      fraction: 1
    }];
  }

  if (strategy === "downgrade") {
    return [{
      model: alternative,
      fraction: 1
    }];
  }

  const easyFraction = ROUTING_PERCENT / 100;

  return [
    {
      model: alternative,
      fraction: easyFraction
    },
    {
      model: current,
      fraction: 1 - easyFraction
    }
  ];
}

function evaluateStrategy(
  workload: ExtractedWorkload,
  current: ModelPricing,
  alternative: ModelPricing | null,
  strategy: StrategyType,
  currentCost: number
) {

  const allocations = getAllocations(
    current,
    alternative,
    strategy
  );

  const strategyCost =
    totalBaseCost(workload, allocations);

  const cachedCost =
    totalCachedCost(workload, allocations);

  const batchedCost =
    totalBatchedCost(workload, allocations);

  // This is Meterline's fictional committed-use
  // assumption, not a public provider discount.
  const committedCost =
    batchedCost * (1 - COMMITTED_DISCOUNT);

  return {
    strategy,
    alternative,

    strategyCost,
    cachedCost,
    batchedCost,
    committedCost,

    savings: {
      modelStrategy:
        currentCost - strategyCost,

      caching:
        strategyCost - cachedCost,

      batch:
        cachedCost - batchedCost,

      committedCapacity:
        batchedCost - committedCost
    }
  };
}

export interface AnalysisOptions {
  // Only enable for visibly labeled development
  // scenarios until MODEL_TIERS.md contains
  // defensible task-specific evidence.
  allowProvisionalRecommendations?: boolean;
}

export function analyzeUnifiedWorkload(
  workload: ExtractedWorkload,
  options: AnalysisOptions = {}
): UnifiedAnalysis {

  const current = findModel(workload.model);

  if (!current) {
    throw new Error(
      `Unsupported model: ${workload.model}`
    );
  }

  const baseline = totalBaseCost(
    workload,
    [{ model: current, fraction: 1 }]
  );

  const candidates = modelPricing.filter((model) => {

    if (model.id === current.id) {
      return false;
    }

    if (!options.allowProvisionalRecommendations) {
      return false;
    }

    const eligible = meetsQualityRequirement(
      model.qualityTier,
      workload.taskType,
      workload.qualityRequirement
    );

    const cheaper =
      costForFraction(workload, model, 1) < baseline;

    return eligible && cheaper;
  });

  const strategies = [
    evaluateStrategy(
      workload,
      current,
      null,
      "keep-current",
      baseline
    )
  ];

  for (const model of candidates) {

    strategies.push(
      evaluateStrategy(
        workload,
        current,
        model,
        "downgrade",
        baseline
      )
    );

    // Routing is only a provisional scenario;
    // there is no production classifier yet.
    strategies.push(
      evaluateStrategy(
        workload,
        current,
        model,
        "routing",
        baseline
      )
    );
  }

  strategies.sort(
    (a, b) =>
      a.committedCost - b.committedCost
  );

  const best = strategies[0];

  if (!best) {
  throw new Error("No optimization strategies available.");
}

  const optimizedCost = Math.min(
    baseline,
    best.committedCost
  );

  const totalSavings =
    baseline - optimizedCost;

  const savings =
    best.committedCost <= baseline
      ? best.savings
      : {
          modelStrategy: 0,
          caching: 0,
          batch: 0,
          committedCapacity: 0
        };

  const topThreeOptions: StrategyResult[] =
    strategies
      .filter((item) => item.alternative !== null)
      .slice(0, 3)
      .map((item) => ({
        strategy: item.strategy,

        modelId: item.alternative!.id,
        modelName: item.alternative!.name,

        ...(item.strategy === "routing"
  ? { secondaryModelId: current.id, routingPercent: ROUTING_PERCENT }
  : {}),

        monthlyCost: item.committedCost,

        monthlySavings:
          baseline - item.committedCost,

        qualityVerified: false
      }));

  return {
    workloadId: workload.id,
    workloadName: workload.name,

    currentModel: current.name,

    recommendedModel:
      best.alternative?.name ?? current.name,

    strategy: best.strategy,

    strategyEvidence:
      best.alternative
        ? "provisional"
        : "current-model",

    currentMonthlyCost: baseline,
    optimizedMonthlyCost: optimizedCost,

    monthlySavings: totalSavings,
    annualSavings: totalSavings * 12,

    savingsPercentage:
      baseline > 0
        ? (totalSavings / baseline) * 100
        : 0,

    savings,

    topThreeOptions,

    assumptions: [
      "Routing share: 70% easy requests, assumed.",
      "Cache hit rate: 80% of repeated-prefix tokens, assumed.",
      "Meterline discount: flat 20% of eligible remaining list cost.",
      "Batch eligibility is applied proportionally.",
      "Model quality compatibility is provisional until validated."
    ]
  };
}