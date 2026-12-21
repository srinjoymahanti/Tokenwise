import {
  TrendingDown,
  Wallet,
  CalendarDays,
  ArrowLeft,
  ShieldCheck
} from "lucide-react";

import type {
  AnalysisData
} from "../types/analysis";

import {
  formatCurrency,
  formatPercentage
} from "../utils/formatCurrency";

import SavingsChart from "./SavingsChart";
import WorkloadResult from "./WorkloadResult";

interface Props {
  analysis: AnalysisData;
  onBack: () => void;
}

export default function ResultsDashboard({
  analysis,
  onBack
}: Props) {

  const { summary, results } = analysis;

  const highSavings = summary.monthlySavings > 1000;

  const lowSavings = summary.monthlySavings < 50;

  return (
    <section className="results-dashboard">

      <div className="dashboard-header">

        <button
          className="back-button"
          type="button"
          onClick={onBack}
        >
          <ArrowLeft size={17} />
          Edit workloads
        </button>

        <div className="eyebrow">
          <ShieldCheck size={15} />
          TOKENWISE COST ANALYSIS
        </div>

        <h1>Your AI spending, optimized.</h1>

        <p>
          Explore where your LLM budget goes and
          discover potential cost-saving opportunities.
        </p>

      </div>

      <div className="metrics-grid">

        <div className="metric-card">

          <Wallet size={22} />

          <span>Current monthly spend</span>

          <strong>
            {formatCurrency(summary.currentMonthlyCost)}
          </strong>

          <small>Estimated from your workloads</small>

        </div>

        <div className="metric-card">

          <TrendingDown size={22} />

          <span>Optimized monthly spend</span>

          <strong className="highlight">
            {formatCurrency(summary.optimizedMonthlyCost)}
          </strong>

          <small>
            {formatPercentage(summary.savingsPercentage)}
            {" potential reduction"}
          </small>

        </div>

        <div className="metric-card">

          <CalendarDays size={22} />

          <span>Potential annual savings</span>

          <strong className="highlight">
            {formatCurrency(summary.annualSavings)}
          </strong>

          <small>Based on 12 months of similar usage</small>

        </div>

      </div>

      <SavingsChart
        savings={summary.savingsBreakdown}
      />

      <div className="results-section-heading">
        <h2>Workload-by-workload analysis</h2>

        <p>
          Review the estimated savings and recommendations
          for each application.
        </p>
      </div>

      <div className="workload-results-list">

        {results.map((result, index) => (

          <WorkloadResult
            key={result.workloadId}
            result={result}
            index={index}
          />

        ))}

      </div>

      {highSavings && (

        <div className="insight-banner">

          <h3>Significant optimization opportunity</h3>

          <p>
            Your estimated savings exceed $1,000 per month.
            Meterline's fictional committed-capacity offering
            illustrates how an additional discount could
            reduce your remaining costs.
          </p>

          <small>
            Lead capture and call booking will be connected
            in the next backend milestone.
          </small>

        </div>

      )}

      {lowSavings && (

        <div className="insight-banner efficient">

          <h3>
            Your workload may already be cost-efficient
          </h3>

          <p>
            We found less than $50 per month in estimated
            savings. A model switch may not be worth
            the engineering effort.
          </p>

          <small>
            Price-drop notifications will be added after
            persistent report storage is implemented.
          </small>

        </div>

      )}

      <div className="dashboard-disclaimer">
        <strong>About these estimates</strong>

        <p>{analysis.disclaimer}</p>

        <p>
          Model alternatives require task-specific validation.
          Results are estimates, not guarantees of savings
          or equivalent performance.
        </p>
      </div>

    </section>
  );
}
