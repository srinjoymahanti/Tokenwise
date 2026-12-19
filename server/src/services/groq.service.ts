import Groq from "groq-sdk";
import { env } from "../config/env.js";
import {
  intakeSchema,
  type IntakeResult,
} from "../schemas/workload.schema.js";

const groq = new Groq({
  apiKey: env.GROQ_API_KEY,
  timeout: 15000,
  maxRetries: 0,
});

const systemPrompt = `
You are the workload extraction engine for TokenWise,
an LLM API cost optimization application.

Your task is to extract structured workload information
from a user's natural language description.

Rules:

1. Extract every distinct LLM workload.
2. Never invent a provider or model.
3. If the provider is unclear, use the closest supported
   provider only when the description provides evidence.
4. If a value is missing, use a reasonable placeholder
   estimate and mark its exact field path in inferredFields.
5. Never claim an estimated value was explicitly provided.
6. Do not calculate API costs or savings.
7. Do not recommend model downgrades.
8. Use the exact enums specified in the JSON schema.

Task mapping:
- chatbot, conversation -> chat
- tagging, labeling, extraction -> classification
- summarizing, condensing -> summarisation
- programming, coding -> code-generation
- retrieval, document question answering -> rag
- multi-step autonomous workflows -> agentic

Quality mapping:
- strict accuracy, highest quality -> frontier
- balanced quality and cost -> good-enough
- lowest acceptable cost -> cheapest

For missing numeric values, use these defaults:
- requestsPerMonth: 10000
- inputTokens: 1000
- outputTokens: 500
- repeatedPrefixPercent: 0
- batchEligiblePercent: 0

Mark every defaulted field in inferredFields using
paths such as workloads[0].inputTokens.

Use the provider names and enum values exactly as defined
in the supplied response schema.
`;

const responseSchema = {
  type: "object",
  properties: {
    workloads: {
      type: "array",
      items: {
        type: "object",
        properties: {
          id: { type: "string" },
          name: { type: "string" },
          provider: {
            type: "string",
            enum: [
              "OpenAI",
              "Anthropic",
              "Google",
              "Mistral",
              "DeepSeek",
              "Groq",
            ],
          },
          model: { type: "string" },
          requestsPerMonth: { type: "number" },
          inputTokens: { type: "number" },
          outputTokens: { type: "number" },
          taskType: {
            type: "string",
            enum: [
              "chat",
              "classification",
              "summarisation",
              "code-generation",
              "rag",
              "agentic",
            ],
          },
          qualityRequirement: {
            type: "string",
            enum: ["frontier", "good-enough", "cheapest"],
          },
          repeatedPrefixPercent: { type: "number" },
          batchEligiblePercent: { type: "number" },
        },
        required: [
          "id",
          "name",
          "provider",
          "model",
          "requestsPerMonth",
          "inputTokens",
          "outputTokens",
          "taskType",
          "qualityRequirement",
          "repeatedPrefixPercent",
          "batchEligiblePercent",
        ],
        additionalProperties: false,
      },
    },
    inferredFields: {
      type: "array",
      items: { type: "string" },
    },
  },
  required: ["workloads", "inferredFields"],
  additionalProperties: false,
};

export async function extractWorkloads(
  description: string
): Promise<IntakeResult> {

  const completion = await groq.chat.completions.create({
    model: env.GROQ_MODEL,
    temperature: 0,
    max_completion_tokens: 2500,

    messages: [
      {
        role: "system",
        content: systemPrompt,
      },
      {
        role: "user",
        content: description,
      },
    ],

    response_format: {
      type: "json_schema",
      json_schema: {
        name: "workload_extraction",
        strict: true,
        schema: responseSchema,
      },
    },
  });

  const content = completion.choices[0]?.message?.content;

  if (!content) {
    throw new Error("Groq returned an empty response.");
  }

  const parsed = JSON.parse(content);

  // Independently validate the LLM output.
  const validated = intakeSchema.safeParse(parsed);

  if (!validated.success) {
    throw new Error("Groq returned invalid workload data.");
  }

  return validated.data;
}
