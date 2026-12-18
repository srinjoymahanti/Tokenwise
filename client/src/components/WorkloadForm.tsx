
import { useEffect, useState } from "react";
import { Plus, ArrowRight, Database } from "lucide-react";
import WorkloadCard from "./WorkloadCard";
import {
  createEmptyWorkload,
  type Workload,
} from "../types/workload";

const STORAGE_KEY = "tokenwise-workloads";

export default function WorkloadForm() {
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
