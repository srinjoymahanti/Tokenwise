
export type Provider =
  | "OpenAI"
  | "Anthropic"
  | "Google"
  | "Mistral"
  | "DeepSeek"
  | "Groq";

export type TaskType =
  | "chat"
  | "classification"
  | "summarisation"
  | "code-generation"
  | "rag"
  | "agentic";

export type QualityRequirement =
  | "frontier"
  | "good-enough"
  | "cheapest";

export interface Workload {
  id: string;
  name: string;
  provider: Provider;
  model: string;
  requestsPerMonth: number;
  inputTokens: number;
  outputTokens: number;
  taskType: TaskType;
  qualityRequirement: QualityRequirement;
  repeatedPrefixPercent: number;
  batchEligiblePercent: number;
}

export const createEmptyWorkload = (): Workload => ({
  id: crypto.randomUUID(),
  name: "",
  provider: "OpenAI",
  model: "",
  requestsPerMonth: 10000,
  inputTokens: 1000,
  outputTokens: 500,
  taskType: "chat",
  qualityRequirement: "good-enough",
  repeatedPrefixPercent: 0,
  batchEligiblePercent: 0,
});
