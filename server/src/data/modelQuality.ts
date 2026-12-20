import type {
  QualityTier
} from "./modelPricing.js";

import type {
  ExtractedWorkload
} from "../schemas/workload.schema.js";

type TaskType = ExtractedWorkload["taskType"];
type QualityRequirement =
  ExtractedWorkload["qualityRequirement"];

const qualityRank: Record<QualityTier, number> = {
  small: 1,
  mid: 2,
  frontier: 3
};

// Provisional policy until benchmark-backed
// per-task model quality evidence is available.
const taskMinimumRank: Record<TaskType, number> = {
  chat: 2,
  classification: 1,
  summarisation: 1,
  "code-generation": 2,
  rag: 2,
  agentic: 3
};

const requirementMinimumRank:
  Record<QualityRequirement, number> = {
    frontier: 3,
    "good-enough": 2,
    cheapest: 1
  };

export function meetsQualityRequirement(
  tier: QualityTier,
  task: TaskType,
  requirement: QualityRequirement
): boolean {

  const requiredRank = Math.max(
    taskMinimumRank[task],
    requirementMinimumRank[requirement]
  );

  return qualityRank[tier] >= requiredRank;
}