import type {
  Request,
  Response
} from "express";

import { z } from "zod";

import {
  workloadSchema
} from "../schemas/workload.schema.js";

import {
  analyzeWorkload
} from "../engine/costEngine.js";

import {
  recommendModels,
  calculateRoutingSavings
} from "../engine/recommendations.js";

const analyzeRequestSchema = z.object({
  workloads: z.array(workloadSchema).min(1).max(10)
});

export function analyzeCosts(
  req: Request,
  res: Response
) {

  const parsed = analyzeRequestSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      message: "Invalid workload data.",
      errors: parsed.error.flatten()
    });
  }

  try {

    const results = parsed.data.workloads.map((workload) => {

  const analysis = analyzeWorkload(workload);

  const recommendations = recommendModels(workload);

  const bestAlternative = recommendations[0];

  const routing = bestAlternative
    ? calculateRoutingSavings(
        workload,
        bestAlternative.modelId,
        70
      )
    : null;

  return {
    ...analysis,
    recommendations,
    routing
  };
});

    const totalCurrentCost = results.reduce(
      (sum, item) => sum + item.currentMonthlyCost,
      0
    );

    const totalOptimizedCost = results.reduce(
      (sum, item) => sum + item.optimizedMonthlyCost,
      0
    );

    return res.status(200).json({
      success: true,

      data: {
        results,

        summary: {
          currentMonthlyCost: totalCurrentCost,
          optimizedMonthlyCost: totalOptimizedCost,

          monthlySavings:
            totalCurrentCost - totalOptimizedCost,

          annualSavings:
            (totalCurrentCost - totalOptimizedCost) * 12
        }
      }
    });

  } catch (error) {

    return res.status(422).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Cost analysis failed."
    });
  }
}