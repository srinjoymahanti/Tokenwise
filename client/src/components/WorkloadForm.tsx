
import { useEffect, useState } from "react";
import {
  Plus,
  ArrowRight,
  Database,
  Sparkles,
  LoaderCircle,
} from "lucide-react";
import WorkloadCard from "./WorkloadCard";
import {
  createEmptyWorkload,
  type Workload,
} from "../types/workload";

const STORAGE_KEY = "tokenwise-workloads";

export default function WorkloadForm() {
  const [description, setDescription] = useState("");
const [aiLoading, setAiLoading] = useState(false);
const [aiError, setAiError] = useState("");
const [inferredFields, setInferredFields] = useState<string[]>([]);
  const [workloads, setWorkloads] = useState<Workload[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) as Workload[] : [
        createEmptyWorkload(),
      ];
    } catch {
      return [createEmptyWorkload()];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(workloads));
  }, [workloads]);

  const updateWorkload = (updated: Workload) => {
    setWorkloads((previous) =>
      previous.map((item) =>
        item.id === updated.id ? updated : item
      )
    );
  };

  const addWorkload = () => {
    setWorkloads((previous) => [
      ...previous,
      createEmptyWorkload(),
    ]);
  };

  const removeWorkload = (id: string) => {
    setWorkloads((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const invalid = workloads.some(
      (item) =>
        !item.name.trim() ||
        !item.model.trim() ||
        !Number.isFinite(item.requestsPerMonth) ||
        item.requestsPerMonth <= 0 ||
        item.inputTokens < 0 ||
        item.outputTokens < 0 ||
        item.repeatedPrefixPercent < 0 ||
        item.repeatedPrefixPercent > 100 ||
        item.batchEligiblePercent < 0 ||
        item.batchEligiblePercent > 100
    );

    if (invalid) {
      alert("Please complete all fields with valid values.");
      return;
    }

    console.log("Submitted workloads:", workloads);
    alert("Workloads validated! Cost engine integration comes next.");
  };

  const handleAIIntake = async () => {
  if (description.trim().length < 20) {
    setAiError("Please describe your workload in at least 20 characters.");
    return;
  }

  setAiLoading(true);
  setAiError("");
  setInferredFields([]);

  try {
    const response = await fetch(
      "http://localhost:5000/api/intake",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          description,
        }),
      }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(
        result.message || "AI extraction failed."
      );
    }

    const extracted = result.data.workloads as Workload[];

    if (!extracted.length) {
      throw new Error("No workloads were extracted.");
    }

    setWorkloads(extracted);
    setInferredFields(result.data.inferredFields ?? []);

  } catch (error) {
    setAiError(
      error instanceof Error
        ? error.message + " You can still enter workloads manually."
        : "AI intake failed. Please use manual entry."
    );
  } finally {
    setAiLoading(false);
  }
};

  return (
    <section className="analyzer-section" id="analyzer">
      <div className="section-heading">
        <div className="eyebrow">
          <Database size={14} />
          WORKLOAD ANALYZER
        </div>

        <h2>Tell us about your AI workload.</h2>

        <p>
          Add the models powering your applications.
          We'll help identify where your money goes.
        </p>
      </div>


<div className="ai-intake-card">
  <div className="ai-intake-heading">
    <div className="ai-icon">
      <Sparkles size={20} />
    </div>

    <div>
      <h3>Describe your workload in plain English</h3>
      <p>Let AI do the initial data extraction for you.</p>
    </div>
  </div>

  <textarea
    className="ai-textarea"
    value={description}
    onChange={(e) => setDescription(e.target.value)}
    maxLength={4000}
    placeholder="Example: We run a customer support chatbot using GPT-4.1. It handles 40,000 requests per month, with 2,000 input tokens and 500 output tokens per request..."
  />

  <div className="ai-intake-footer">
    <span>{description.length}/4000 characters</span>

    <button
      type="button"
      className="primary-button"
      onClick={handleAIIntake}
      disabled={aiLoading}
    >
      {aiLoading ? (
        <>
          <LoaderCircle className="spin" size={17} />
          Analyzing...
        </>
      ) : (
        <>
          <Sparkles size={17} />
          Extract with AI
        </>
      )}
    </button>
  </div>

  {aiError && (
    <p className="ai-error" role="alert">
      {aiError}
    </p>
  )}

  {inferredFields.length > 0 && (
    <div className="inferred-notice">
      <strong>Review your extracted data</strong>
      <p>
        The following fields were estimated by AI.
        Please verify them before continuing.
      </p>

      <ul>
        {inferredFields.map((field) => (
          <li key={field}>{field}</li>
        ))}
      </ul>
    </div>
  )}
</div>

      <form onSubmit={handleSubmit}>
        <div className="workload-list">
          {workloads.map((workload, index) => (
            <WorkloadCard
              key={workload.id}
              workload={workload}
              index={index}
              onChange={updateWorkload}
              onRemove={() => removeWorkload(workload.id)}
            />
          ))}
        </div>

        <button
          type="button"
          className="add-button"
          onClick={addWorkload}
        >
          <Plus size={18} />
          Add another workload
        </button>

        <div className="form-footer">
          <div className="save-indicator">
            <span className="save-dot" />
            Your inputs are saved automatically
          </div>

          <button className="primary-button" type="submit">
            Analyze workloads
            <ArrowRight size={18} />
          </button>
        </div>
      </form>
    </section>
  );
}
