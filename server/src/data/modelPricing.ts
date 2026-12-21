export type QualityTier = "frontier" | "mid" | "small";

export interface ModelPricing {
  id: string;
  provider: string;
  name: string;

  // USD per million tokens
  inputPrice: number;
  outputPrice: number;

  cachedInputPrice?: number;
  batchDiscount?: number;

  // Some providers charge more to create a cache entry.
  cacheWritePrice?: number;

  qualityTier: QualityTier;
  source: string;
}

export const modelPricing: ModelPricing[] = [
  {
    id: "mistral-large-4",
    provider: "Mistral",
    name: "Mistral Large 4",
    inputPrice: 0.7,
    outputPrice: 2.1,
    cachedInputPrice: 0.07,
    qualityTier: "frontier",
    source: "https://docs.mistral.ai/inference/pricing"
  },
  {
    id: "mistral-small-4",
    provider: "Mistral",
    name: "Mistral Small 4",
    inputPrice: 0.15,
    outputPrice: 0.6,
    qualityTier: "mid",
    source: "https://docs.mistral.ai/inference/pricing"
  },
  {
    id: "openai/gpt-oss-120b",
    provider: "Groq",
    name: "GPT-OSS 120B",
    inputPrice: 0.33,
    outputPrice: 0.71,
    qualityTier: "mid",
    source: "https://console.groq.com/docs/models"
  },
  {
    id: "openai/gpt-oss-20b",
    provider: "Groq",
    name: "GPT-OSS 20B",
    inputPrice: 0.17,
    outputPrice: 0.36,
    qualityTier: "small",
    source: "https://console.groq.com/docs/models"
  },
  {
    id: "deepseek-flash",
    provider: "DeepSeek",
    name: "DeepSeek Flash",
    inputPrice: 0.3,
    outputPrice: 1.2,
    cachedInputPrice: 0.006,
    qualityTier: "small",
    source: "https://api-docs.deepseek.com/quick_start/pricing/"
  },
  {
    id: "deepseek-v4-pro",
    provider: "DeepSeek",
    name: "DeepSeek V4 Pro",
    inputPrice: 1.32,
    outputPrice: 3.96,
    cachedInputPrice: 0.044,
    qualityTier: "frontier",
    source: "https://api-docs.deepseek.com/quick_start/pricing/"
  },
  {
  id: "gpt-4.1",
  provider: "OpenAI",
  name: "GPT-4.1",
  inputPrice: 2,
  outputPrice: 8,
  cachedInputPrice: 0.5,
  qualityTier: "frontier",
  source: "https://developers.openai.com/api/docs/pricing"
},
{
  id: "gpt-4.1-mini",
  provider: "OpenAI",
  name: "GPT-4.1 Mini",
  inputPrice: 0.4,
  outputPrice: 1.6,
  cachedInputPrice: 0.1,
  qualityTier: "mid",
  source: "https://developers.openai.com/api/docs/pricing"
},
{
  id: "claude-opus-4-5-20251101",
  provider: "Anthropic",
  name: "Claude Opus 4.5",
  inputPrice: 5,
  outputPrice: 25,
  cachedInputPrice: 0.5,
  batchDiscount: 0.5,
  qualityTier: "frontier",
  source: "https://platform.claude.com/docs/en/about-claude/pricing"
},
{
  id: "claude-haiku-4-5-20251001",
  provider: "Anthropic",
  name: "Claude Haiku 4.5",
  inputPrice: 1,
  outputPrice: 5,
  cachedInputPrice: 0.1,
  batchDiscount: 0.5,
  qualityTier: "small",
  source: "https://platform.claude.com/docs/en/about-claude/pricing"
},
{
  id: "gpt-4o-mini",
  provider: "OpenAI",
  name: "GPT-4o Mini",
  inputPrice: 0.15,
  outputPrice: 0.60,
  cachedInputPrice: 0.075,
  qualityTier: "small",
  source: "https://developers.openai.com/api/docs/pricing"
},
{
  id: "claude-sonnet-4-6",
  provider: "Anthropic",
  name: "Claude Sonnet 4.6",
  inputPrice: 3,
  outputPrice: 15,
  cachedInputPrice: 0.30,
  cacheWritePrice: 3.75,
  batchDiscount: 0.50,
  qualityTier: "mid",
  source: "https://platform.claude.com/docs/en/about-claude/pricing"
},
{
  id: "claude-haiku-4-5-20251001",
  provider: "Anthropic",
  name: "Claude Haiku 4.5",
  inputPrice: 1,
  outputPrice: 5,
  cachedInputPrice: 0.10,
  cacheWritePrice: 1.25,
  batchDiscount: 0.50,
  qualityTier: "small",
  source: "https://platform.claude.com/docs/en/about-claude/pricing"
},
{
  id: "gemini-2.5-flash-lite",
  provider: "Google",
  name: "Gemini 2.5 Flash Lite",
  inputPrice: 0.10,
  outputPrice: 0.40,
  batchDiscount: 0.50,
  qualityTier: "small",
  source: "https://ai.google.dev/gemini-api/docs/pricing"
},
{
  id: "ministral-3-3b",
  provider: "Mistral",
  name: "Ministral 3 3B",
  inputPrice: 0.10,
  outputPrice: 0.10,
  qualityTier: "small",
  source: "https://docs.mistral.ai/inference/pricing"
}
];

export function findModel(modelId: string) {
  return modelPricing.find(
    (model) => model.id === modelId
  );
}