import {
  describe,
  it,
  expect
} from "vitest";

import {
  calculateBaseCost,
  calculateCachingCost,
  calculateBatchCost,
  calculateCommittedCost,
  analyzeWorkload
} from "./costEngine.js";

import {
  findModel
} from "../data/modelPricing.js";

import type {
  ExtractedWorkload
} from "../schemas/workload.schema.js";

const workload: ExtractedWorkload = {
  id: "test-001",
  name: "Test Chatbot",
  provider: "Mistral",
  model: "mistral-large-4",
  requestsPerMonth: 40000,
  inputTokens: 2000,
  outputTokens: 500,
  taskType: "chat",
  qualityRequirement: "good-enough",
  repeatedPrefixPercent: 50,
  batchEligiblePercent: 0
};

const model = findModel("mistral-large-4")!;

describe("TokenWise Cost Engine", () => {

  it("calculates base monthly cost correctly", () => {
    expect(calculateBaseCost(workload, model))
      .toBeCloseTo(98);
  });

  it("calculates caching cost correctly", () => {
    expect(calculateCachingCost(workload, model))
      .toBeCloseTo(72.8);
  });

  it("does not apply unsupported batch discounts", () => {
    expect(calculateBatchCost(72.8, workload, model))
      .toBeCloseTo(72.8);
  });

  it("applies committed discount correctly", () => {
    expect(calculateCommittedCost(100))
      .toBeCloseTo(80);
  });

  it("does not double-count savings", () => {
    const result = analyzeWorkload(workload);

    const totalLeverSavings =
      result.savings.caching +
      result.savings.batching +
      result.savings.committedCapacity;

    expect(totalLeverSavings)
      .toBeCloseTo(result.monthlySavings);
  });

  it("never generates negative savings for this scenario", () => {
    const result = analyzeWorkload(workload);

    expect(result.monthlySavings)
      .toBeGreaterThanOrEqual(0);
  });
});