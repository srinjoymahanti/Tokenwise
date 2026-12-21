export type StrategyType =
  | "keep-current"
  | "downgrade"
  | "routing";

export interface SavingsBreakdown {
  modelStrategy: number;
  caching: number;
  batch: number;
  committedCapacity: number;
}

export interface ModelOption {
  strategy: StrategyType;

  modelId: string;
  modelName: string;

  secondaryModelId?: string;
  routingPercent?: number;

  monthlyCost: number;
  monthlySavings: number;

  qualityVerified: boolean;
}

export interface WorkloadAnalysis {
  workloadId: string;
  workloadName: string;

  currentModel: string;
  recommendedModel: string;

  strategy: StrategyType;
  strategyEvidence: "provisional" | "current-model";

  currentMonthlyCost: number;
  optimizedMonthlyCost: number;

  monthlySavings: number;
  annualSavings: number;
  savingsPercentage: number;

  savings: SavingsBreakdown;

  topThreeOptions: ModelOption[];

  assumptions: string[];
}

export interface AnalysisSummary {
  currentMonthlyCost: number;
  optimizedMonthlyCost: number;

  monthlySavings: number;
  annualSavings: number;
  savingsPercentage: number;

  savingsBreakdown: SavingsBreakdown;
}

export interface AnalysisData {
  results: WorkloadAnalysis[];
  summary: AnalysisSummary;
  disclaimer: string;
}

export interface AnalysisResponse {
  success: boolean;
  data?: AnalysisData;
  message?: string;
}