
import { z } from "zod";

export const workloadSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  provider: z.enum([
    "OpenAI",
    "Anthropic",
    "Google",
    "Mistral",
    "DeepSeek",
    "Groq",
  ]),
  model: z.string().min(1),

  requestsPerMonth: z.number().positive(),
  inputTokens: z.number().nonnegative(),
  outputTokens: z.number().nonnegative(),

  taskType: z.enum([
    "chat",
    "classification",
    "summarisation",
    "code-generation",
    "rag",
    "agentic",
  ]),

  qualityRequirement: z.enum([
    "frontier",
    "good-enough",
    "cheapest",
  ]),

  repeatedPrefixPercent: z.number().min(0).max(100),
  batchEligiblePercent: z.number().min(0).max(100),
});

export const intakeSchema = z.object({
  workloads: z.array(workloadSchema).min(1).max(10),
  inferredFields: z.array(z.string()),
});

export const intakeRequestSchema = z.object({
  description: z.string().trim().min(20).max(4000),
});

export type ExtractedWorkload = z.infer<
  typeof workloadSchema
>;

export type IntakeResult = z.infer<
  typeof intakeSchema
>;
