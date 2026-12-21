import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle
} from "lucide-react";

import type {
  WorkloadAnalysis
} from "../types/analysis";

import {
  formatCurrency,
  formatPercentage
} from "../utils/formatCurrency";

interface Props {
  result: WorkloadAnalysis;
  index: number;
}

export default function WorkloadResult({
  result,
  index
}: Props) {

  const strategyLabels = {
    "keep-current": "Keep current model",
    downgrade: "Switch model",
    routing: "Intelligent routing"
  };

  return (
    <article className="workload-result-card">

      <div className="result-card-header">

        <div>
          <span className="workload-number">
            WORKLOAD {String(index + 1).padStart(2, "0")}
          </span>

          <h3>{result.workloadName}</h3>
        </div>

        <div className="savings-badge">
          {formatPercentage(result.savingsPercentage)} savings
        </div>

      </div>

      <div className="model-comparison">

        <div>
          <span className="comparison-label">
            Current model
          </span>

          <strong>{result.currentModel}</strong>

          <p>
            {formatCurrency(result.currentMonthlyCost)}
            {" / month"}
          </p>
        </div>

        <ArrowRight className="comparison-arrow" size={20} />

        <div>
          <span className="comparison-label">
            Recommended strategy
          </span>

          <strong>{result.recommendedModel}</strong>

          <small>
            {strategyLabels[result.strategy]}
          </small>

          <p className="highlight">
            {formatCurrency(result.optimizedMonthlyCost)}
            {" / month"}
          </p>
        </div>

      </div>

      <div className="result-savings-row">

        <div>
          <span>Monthly savings</span>

          <strong>
            {formatCurrency(result.monthlySavings)}
          </strong>
        </div>

        <div>
          <span>Annual savings</span>

          <strong>
            {formatCurrency(result.annualSavings)}
          </strong>
        </div>

      </div>

      <div className="recommendation-reason">

        {result.strategy === "keep-current" ? (
          <>
            <CheckCircle2 size={18} />

            <p>
              No model switch has been verified for this
              workload. The estimate uses your current
              model with applicable pricing optimizations.
            </p>
          </>
        ) : (
          <>
            <AlertTriangle size={18} />

            <p>
              This is a provisional model strategy.
              Validate output quality and task performance
              before changing your production model.
            </p>
          </>
        )}

      </div>

      <div className="model-options">

        <h4>Potential model alternatives</h4>

        {result.topThreeOptions.length === 0 ? (

          <p className="muted-text">
            No validated alternatives are available yet.
            Your current model remains the baseline.
          </p>

        ) : (

          <div className="options-list">

            {result.topThreeOptions.map((option, optionIndex) => (

              <div
                className="option-row"
                key={`${option.modelId}-${option.strategy}-${optionIndex}`}
              >

                <div>
                  <strong>{option.modelName}</strong>

                  <span>
                    {strategyLabels[option.strategy]}
                    {" · Quality not verified"}
                  </span>
                </div>

                <div className="option-price">
                  <strong>
                    {formatCurrency(option.monthlyCost)}
                  </strong>

                  <span>per month</span>
                </div>

              </div>

            ))}

          </div>

        )}

      </div>

      <details className="assumptions-details">
        <summary>View calculation assumptions</summary>

        <ul>
          {result.assumptions.map((assumption, index) => (
            <li key={index}>{assumption}</li>
          ))}
        </ul>
      </details>

    </article>
  );
}