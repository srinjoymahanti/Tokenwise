import {
  describe,
  it,
  expect
} from "vitest";

import {
  recommendModels,
  calculateRoutingSavings,
  chooseBestStrategy
} from "./recommendations.js";

import type {
  ExtractedWorkload
} from "../schemas/workload.schema.js";

const workload: ExtractedWorkload = {
  id: "test-routing",
  name: "Ticket Classification",
  provider: "Mistral",
  model: "mistral-large-4",
  requestsPerMonth: 100000,
  inputTokens: 1000,
  outputTokens: 200,
  taskType: "classification",
  qualityRequirement: "cheapest",
  repeatedPrefixPercent: 0,
  batchEligiblePercent: 0
};

describe("Model Recommendations", () => {

  it("returns at most three recommendations", () => {
    const recommendations = recommendModels(workload);

    expect(recommendations.length)
      .toBeLessThanOrEqual(3);
  });

  it("only suggests cheaper alternatives", () => {
    const recommendations = recommendModels(workload);

    for (const model of recommendations) {
      expect(model.monthlySavings).toBeGreaterThan(0);
    }
  });

  it("calculates routing savings", () => {
    const result = calculateRoutingSavings(
      workload,
      "mistral-small-4",
      70
    );

    expect(result.monthlySavings)
      .toBeGreaterThan(0);
  });

  it("does not double-count routing and downgrade", () => {
    const result = chooseBestStrategy(
      workload,
      "mistral-small-4",
      70
    );

    expect(result.monthlySavings).toBeGreaterThanOrEqual(0);

    expect(result.monthlySavings)
      .toBeLessThanOrEqual(
        calculateRoutingSavings(
          workload,
          "mistral-small-4",
          100
        ).monthlySavings
      );
  });

  it("rejects invalid routing percentages", () => {
    expect(() =>
      calculateRoutingSavings(
        workload,
        "mistral-small-4",
        150
      )
    ).toThrow();
  });
});