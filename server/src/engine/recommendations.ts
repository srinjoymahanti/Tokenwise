import {
  modelPricing,
  findModel
} from "../data/modelPricing.js";

import {
  meetsQualityRequirement
} from "../data/modelQuality.js";

import {
  calculateBaseCost
} from "./costEngine.js";

import type {
  ExtractedWorkload
} from "../schemas/workload.schema.js";

export interface ModelRecommendation {
  modelId: string;
  provider: string;
  modelName: string;
  qualityTier: string;

  monthlyCost: number;
  monthlySavings: number;
  annualSavings: number;

  savingsPercentage: number;

  reason: string;
  evidenceStatus: "provisional";
}

export function recommendModels(
  workload: ExtractedWorkload
): ModelRecommendation[] {

  const currentModel = findModel(workload.model);

  if (!currentModel) {
    throw new Error(
      `Unsupported model: ${workload.model}`
    );
  }

  const currentCost = calculateBaseCost(
    workload,
    currentModel
  );

  const recommendations = modelPricing
    .filter((model) => {

      if (model.id === currentModel.id) {
        return false;
      }

      return meetsQualityRequirement(
        model.qualityTier,
        workload.taskType,
        workload.qualityRequirement
      );
    })

    .map((model) => {

      const alternativeCost = calculateBaseCost(
        workload,
        model
      );

      const monthlySavings =
        currentCost - alternativeCost;

      const savingsPercentage =
        currentCost > 0
          ? (monthlySavings / currentCost) * 100
          : 0;

      return {
        modelId: model.id,
        provider: model.provider,
        modelName: model.name,
        qualityTier: model.qualityTier,

        monthlyCost: alternativeCost,
        monthlySavings,
        annualSavings: monthlySavings * 12,
        savingsPercentage,

        evidenceStatus: "provisional" as const,

        reason:
          `Potential alternative for ${workload.taskType}. ` +
          `Quality compatibility requires benchmark validation.`
      };
    })

    .filter((model) => model.monthlySavings > 0)

    .sort((a, b) => a.monthlyCost - b.monthlyCost)

    .slice(0, 3);

  return recommendations;
}

export interface RoutingResult {
  primaryModel: string;
  secondaryModel: string;

  easyRequestPercent: number;

  originalCost: number;
  routedCost: number;

  monthlySavings: number;
  annualSavings: number;
}

export function calculateRoutingSavings(
  workload: ExtractedWorkload,
  cheaperModelId: string,
  easyRequestPercent = 70
): RoutingResult {

  const currentModel = findModel(workload.model);
  const cheaperModel = findModel(cheaperModelId);

  if (!currentModel || !cheaperModel) {
    throw new Error("Invalid model selection.");
  }

  if (
    !Number.isFinite(easyRequestPercent) ||
    easyRequestPercent < 0 ||
    easyRequestPercent > 100
  ) {
    throw new Error(
      "Routing percentage must be between 0 and 100."
    );
  }

  const originalCost = calculateBaseCost(
    workload,
    currentModel
  );

  const cheaperCost = calculateBaseCost(
    workload,
    cheaperModel
  );

  if (cheaperCost >= originalCost) {
    throw new Error(
      "Routing model must be cheaper than the current model."
    );
  }

  // Split workload across the two models.
  const easyFraction = easyRequestPercent / 100;

  const routedCost =
    originalCost * (1 - easyFraction) +
    cheaperCost * easyFraction;

  const monthlySavings = originalCost - routedCost;

  return {
    primaryModel: currentModel.name,
    secondaryModel: cheaperModel.name,

    easyRequestPercent,

    originalCost,
    routedCost,

    monthlySavings,
    annualSavings: monthlySavings * 12
  };
}

export interface OptimizationStrategy {
  strategy: "keep-current" | "downgrade" | "routing";
  monthlyCost: number;
  monthlySavings: number;
}

export function chooseBestStrategy(
  workload: ExtractedWorkload,
  cheaperModelId: string,
  easyRequestPercent = 70
): OptimizationStrategy {

  const currentModel = findModel(workload.model);
  const alternativeModel = findModel(cheaperModelId);

  if (!currentModel || !alternativeModel) {
    throw new Error("Unsupported model.");
  }

  const currentCost = calculateBaseCost(
    workload,
    currentModel
  );

  const downgradeCost = calculateBaseCost(
    workload,
    alternativeModel
  );

  const routing = calculateRoutingSavings(
    workload,
    cheaperModelId,
    easyRequestPercent
  );

  const strategies: OptimizationStrategy[] = [
    {
      strategy: "keep-current",
      monthlyCost: currentCost,
      monthlySavings: 0
    },
    {
      strategy: "downgrade",
      monthlyCost: downgradeCost,
      monthlySavings: currentCost - downgradeCost
    },
    {
      strategy: "routing",
      monthlyCost: routing.routedCost,
      monthlySavings: routing.monthlySavings
    }
  ];

  const bestStrategy = strategies.sort(
  (a, b) => a.monthlyCost - b.monthlyCost
)[0];

if (!bestStrategy) {
  throw new Error("No optimization strategies available.");
}

return bestStrategy;
}