import {
  describe,
  it,
  expect
} from "vitest";

import {
  analyzeUnifiedWorkload
} from "./unifiedEngine.js";

import type {
  ExtractedWorkload
} from "../schemas/workload.schema.js";

const workload: ExtractedWorkload = {
  id: "test-001",
  name: "Support Chatbot",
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

describe("Unified Optimization Engine", () => {

  it("calculates baseline cost correctly", () => {

    const result = analyzeUnifiedWorkload(workload);

    expect(result.currentMonthlyCost)
      .toBeCloseTo(98);
  });

  it("does not recommend unverified alternatives by default", () => {

    const result = analyzeUnifiedWorkload(workload);

    expect(result.strategy)
      .toBe("keep-current");

    expect(result.topThreeOptions)
      .toHaveLength(0);
  });

  it("does not generate negative savings", () => {

    const result = analyzeUnifiedWorkload(workload);

    expect(result.monthlySavings)
      .toBeGreaterThanOrEqual(0);
  });

  it("calculates annual savings correctly", () => {

    const result = analyzeUnifiedWorkload(workload);

    expect(result.annualSavings)
      .toBeCloseTo(result.monthlySavings * 12);
  });

  it("prevents double-counting of savings", () => {

    const result = analyzeUnifiedWorkload(workload);

    const breakdown = result.savings;

    const total =
      breakdown.modelStrategy +
      breakdown.caching +
      breakdown.batch +
      breakdown.committedCapacity;

    expect(total)
      .toBeCloseTo(result.monthlySavings);
  });

  it("does not apply caching when prefix repetition is zero", () => {

    const result = analyzeUnifiedWorkload({
      ...workload,
      repeatedPrefixPercent: 0
    });

    expect(result.savings.caching)
      .toBeCloseTo(0);
  });

  it("does not apply batch savings to unsupported models", () => {

    const result = analyzeUnifiedWorkload({
      ...workload,
      batchEligiblePercent: 100
    });

    expect(result.savings.batch)
      .toBeCloseTo(0);
  });

  it("allows provisional comparison in development tests", () => {

    const result = analyzeUnifiedWorkload(
      workload,
      {
        allowProvisionalRecommendations: true
      }
    );

    expect(result.topThreeOptions.length)
      .toBeLessThanOrEqual(3);

    for (const option of result.topThreeOptions) {
      expect(option.qualityVerified).toBe(false);
    }
  });

  it("throws an error for unsupported models", () => {

    expect(() =>
      analyzeUnifiedWorkload({
        ...workload,
        model: "unknown-model"
      })
    ).toThrow("Unsupported model");
  });
});