import {
  findModel,
  type ModelPricing
} from "../data/modelPricing.js";

import type {
  ExtractedWorkload
} from "../schemas/workload.schema.js";

export interface CostBreakdown {
  model: string;
  currentMonthlyCost: number;
  optimizedMonthlyCost: number;
  monthlySavings: number;
  annualSavings: number;

  savings: {
    caching: number;
    batching: number;
    committedCapacity: number;
  };
}

const MILLION = 1_000_000;

export function calculateBaseCost(
  workload: ExtractedWorkload,
  model: ModelPricing
): number {

  const monthlyInputTokens =
    workload.requestsPerMonth * workload.inputTokens;

  const monthlyOutputTokens =
    workload.requestsPerMonth * workload.outputTokens;

  const inputCost =
    (monthlyInputTokens / MILLION) * model.inputPrice;

  const outputCost =
    (monthlyOutputTokens / MILLION) * model.outputPrice;

  return inputCost + outputCost;
}

export function calculateCachingCost(
  workload: ExtractedWorkload,
  model: ModelPricing
): number {

  const baseCost = calculateBaseCost(workload, model);

  if (model.cachedInputPrice === undefined) {
    return baseCost;
  }

  const repeatedFraction =
    workload.repeatedPrefixPercent / 100;

  const monthlyInputTokens =
    workload.requestsPerMonth * workload.inputTokens;

  const monthlyOutputTokens =
    workload.requestsPerMonth * workload.outputTokens;

  const normalInputTokens =
    monthlyInputTokens * (1 - repeatedFraction);

  const cachedInputTokens =
    monthlyInputTokens * repeatedFraction;

  const inputCost =
    (normalInputTokens / MILLION) * model.inputPrice +
    (cachedInputTokens / MILLION) * model.cachedInputPrice;

  const outputCost =
    (monthlyOutputTokens / MILLION) * model.outputPrice;

  return inputCost + outputCost;
}

export function calculateBatchCost(
  costAfterCaching: number,
  workload: ExtractedWorkload,
  model: ModelPricing
): number {

  if (model.batchDiscount === undefined) {
    return costAfterCaching;
  }

  const eligibleFraction =
    workload.batchEligiblePercent / 100;

  const effectiveDiscount =
    eligibleFraction * model.batchDiscount;

  return costAfterCaching * (1 - effectiveDiscount);
}

export function calculateCommittedCost(
  costAfterOptimizations: number
): number {

  const COMMITTED_DISCOUNT = 0.20;

  return costAfterOptimizations * (1 - COMMITTED_DISCOUNT);
}

export function analyzeWorkload(
  workload: ExtractedWorkload
): CostBreakdown {

  const model = findModel(workload.model);

  if (!model) {
    throw new Error(
      `Unsupported model: ${workload.model}`
    );
  }

  // Step 1: Original cost
  const originalCost = calculateBaseCost(workload, model);

  // Step 2: Apply caching to the original model
  const cachedCost = calculateCachingCost(workload, model);

  // Step 3: Apply batch discount to remaining cost
  const batchedCost = calculateBatchCost(
    cachedCost,
    workload,
    model
  );

  // Step 4: Apply committed capacity discount last
  const committedCost = calculateCommittedCost(batchedCost);

  return {
    model: model.name,

    currentMonthlyCost: originalCost,

    optimizedMonthlyCost: committedCost,

    monthlySavings: originalCost - committedCost,

    annualSavings:
      (originalCost - committedCost) * 12,

    savings: {
      caching: originalCost - cachedCost,
      batching: cachedCost - batchedCost,
      committedCapacity: batchedCost - committedCost
    }
  };
}