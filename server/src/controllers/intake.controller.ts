
import type { Request, Response } from "express";
import { intakeRequestSchema } from "../schemas/workload.schema.js";
import { extractWorkloads } from "../services/groq.service.js";

export async function createIntake(
  req: Request,
  res: Response
) {
  try {
    // Validate incoming user input.
    const request = intakeRequestSchema.safeParse(req.body);

    if (!request.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid workload description.",
        errors: request.error.flatten(),
      });
    }

    const result = await extractWorkloads(
      request.data.description
    );

    return res.status(200).json({
      success: true,
      message: "Workloads extracted successfully.",
      data: result,
    });

  } catch (error) {
    console.error("Intake error:", error);

    return res.status(503).json({
      success: false,
      message:
        "AI intake is temporarily unavailable. Please use manual entry.",
      fallback: "manual",
    });
  }
}
