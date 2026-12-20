export type QualityTier = "frontier" | "mid" | "small";

export interface ModelPricing {
  id: string;
  provider: string;
  name: string;

  inputPrice: number;
  outputPrice: number;

  cachedInputPrice?: number;
  batchDiscount?: number;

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
  }
];

export function findModel(modelId: string) {
  return modelPricing.find(
    (model) => model.id === modelId
  );
}