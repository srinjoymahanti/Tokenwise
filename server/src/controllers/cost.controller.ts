import type {
  Request,
  Response
} from "express";

import { z } from "zod";

import {
  workloadSchema
} from "../schemas/workload.schema.js";

import {
  analyzeUnifiedWorkload
} from "../engine/unifiedEngine.js";

const requestSchema = z.object({
  workloads: z.array(workloadSchema).min(1).max(10),

  // Explicit development-only option.
  // Never enable this on public production reports.
  provisionalRecommendations: z.boolean().optional()
});

export function analyzeCosts(
  req: Request,
  res: Response
) {

  const parsed = requestSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      message: "Invalid workload data.",
      errors: parsed.error.flatten()
    });
  }

  try {

    // Never trust a public request parameter to
    // enable unverified quality recommendations.
    const allowProvisional =
      process.env.NODE_ENV !== "production" &&
      parsed.data.provisionalRecommendations === true;

    const results = parsed.data.workloads.map(
      workload => analyzeUnifiedWorkload(
        workload,
        {
          allowProvisionalRecommendations:
            allowProvisional
        }
      )
    );

    const currentMonthlyCost = results.reduce(
      (total, item) =>
        total + item.currentMonthlyCost,
      0
    );

    const optimizedMonthlyCost = results.reduce(
      (total, item) =>
        total + item.optimizedMonthlyCost,
      0
    );

    const monthlySavings =
      currentMonthlyCost - optimizedMonthlyCost;

    const savingsBreakdown =
      results.reduce(
        (total, item) => ({
          modelStrategy:
            total.modelStrategy +
            item.savings.modelStrategy,

          caching:
            total.caching +
            item.savings.caching,

          batch:
            total.batch +
            item.savings.batch,

          committedCapacity:
            total.committedCapacity +
            item.savings.committedCapacity
        }),
        {
          modelStrategy: 0,
          caching: 0,
          batch: 0,
          committedCapacity: 0
        }
      );

    return res.status(200).json({
      success: true,

      data: {
        results,

        summary: {
          currentMonthlyCost,
          optimizedMonthlyCost,

          monthlySavings,
          annualSavings: monthlySavings * 12,

          savingsPercentage:
            currentMonthlyCost > 0
              ? (monthlySavings / currentMonthlyCost) * 100
              : 0,

          savingsBreakdown
        },

        disclaimer:
          "Estimates depend on token usage, cache behavior, " +
          "model suitability, and provider pricing. " +
          "Provisional alternatives require validation."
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