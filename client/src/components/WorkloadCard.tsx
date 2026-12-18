
import { Trash2 } from "lucide-react";
import type { Workload } from "../types/workload";

interface Props {
  workload: Workload;
  index: number;
  onChange: (updated: Workload) => void;
  onRemove: () => void;
}

export default function WorkloadCard({
  workload,
  index,
  onChange,
  onRemove,
}: Props) {
  const update = (field: keyof Workload, value: string | number) => {
  onChange({ ...workload, [field]: value } as Workload);
};

  return (
    <div className="workload-card">
      <div className="workload-header">
        <div>
          <span className="workload-number">
            WORKLOAD {String(index + 1).padStart(2, "0")}
          </span>
          <h3>{workload.name || `Workload ${index + 1}`}</h3>
        </div>

        <button
          className="remove-button"
          onClick={onRemove}
          aria-label={`Remove workload ${index + 1}`}
          type="button"
        >
          <Trash2 size={17} />
        </button>
      </div>

      <div className="form-grid">
        <div className="field full-width">
          <label>Workload name</label>
          <input
            value={workload.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="e.g. Customer support chatbot"
          />
        </div>

        <div className="field">
          <label>Provider</label>
          <select
            value={workload.provider}
            onChange={(e) => update("provider", e.target.value)}
          >
            {[
              "OpenAI",
              "Anthropic",
              "Google",
              "Mistral",
              "DeepSeek",
              "Groq",
            ].map((provider) => (
              <option key={provider} value={provider}>
                {provider}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label>Model name</label>
          <input
            value={workload.model}
            onChange={(e) => update("model", e.target.value)}
            placeholder="e.g. gpt-4.1"
          />
        </div>

        <div className="field">
          <label>Requests per month</label>
          <input
            type="number"
            min="1"
            value={workload.requestsPerMonth}
            onChange={(e) =>
              update("requestsPerMonth", Number(e.target.value))
            }
          />
        </div>

        <div className="field">
          <label>Average input tokens / request</label>
          <input
            type="number"
            min="0"
            value={workload.inputTokens}
            onChange={(e) =>
              update("inputTokens", Number(e.target.value))
            }
          />
        </div>

        <div className="field">
          <label>Average output tokens / request</label>
          <input
            type="number"
            min="0"
            value={workload.outputTokens}
            onChange={(e) =>
              update("outputTokens", Number(e.target.value))
            }
          />
        </div>

        <div className="field">
          <label>Task type</label>
          <select
            value={workload.taskType}
            onChange={(e) => update("taskType", e.target.value)}
          >
            <option value="chat">Chat</option>
            <option value="classification">Classification / Extraction</option>
            <option value="summarisation">Summarisation</option>
            <option value="code-generation">Code generation</option>
            <option value="rag">RAG / Q&A</option>
            <option value="agentic">Agentic / Multi-step</option>
          </select>
        </div>

        <div className="field full-width">
          <label>Quality requirement</label>
          <select
            value={workload.qualityRequirement}
            onChange={(e) =>
              update("qualityRequirement", e.target.value)
            }
          >
            <option value="frontier">Must stay frontier</option>
            <option value="good-enough">Good enough is fine</option>
            <option value="cheapest">Cheapest that works</option>
          </select>
        </div>

        <div className="field">
          <label>Repeated input prefix (%)</label>
          <input
            type="number"
            min="0"
            max="100"
            value={workload.repeatedPrefixPercent}
            onChange={(e) =>
              update("repeatedPrefixPercent", Number(e.target.value))
            }
          />
          <small>Share of input tokens that repeat across requests.</small>
        </div>

        <div className="field">
          <label>Batch eligible requests (%)</label>
          <input
            type="number"
            min="0"
            max="100"
            value={workload.batchEligiblePercent}
            onChange={(e) =>
              update("batchEligiblePercent", Number(e.target.value))
            }
          />
          <small>Share of requests that can wait up to 24 hours.</small>
        </div>
      </div>
    </div>
  );
}
