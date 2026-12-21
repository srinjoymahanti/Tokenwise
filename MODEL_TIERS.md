# TokenWise — MODEL_TIERS.md

**Research checked:** 2026-12-21 (IST)  
**Purpose:** Explain the quality evidence, judgments, and limitations behind TokenWise model recommendations for each user workload type.

## Important status

**This is an evidence register plus a provisional evaluation policy, not a claim that cheaper models have passed a head-to-head benchmark on the user's application.** The initial `server/src/data/modelQuality.ts` uses a single model quality tier with task minima. That is **not** a benchmark-derived per-task evaluation, so the engine's default is to **disable provisional model-switching recommendations**. A pricing comparison is not proof of quality equivalence.

## Tier meanings

- **Frontier:** Candidate for high-consequence reasoning, advanced coding, or multi-step agent workflows; still must pass user-specific evaluation.
- **Mid:** Candidate for balanced interactive chat, coding assistance, and RAG where reliable task completion is essential.
- **Small:** Candidate for well-bounded classification, extraction, tagging, and short summaries where measurable quality thresholds can be met.

These are **product policy labels**. They are not vendor certifications, and no single leaderboard score automatically determines all six task types.

## Task-by-task provisional policy

| Workload task | Provisional minimum for "cheapest that works" | Minimum for "good enough" | "Must stay frontier" | Why / evidence to examine |
|---|---|---|---|---|
| Chat | Mid | Mid | Frontier | Conversational instruction following and refusal reliability; provider model descriptions and sampled chat evaluations |
| Classification / extraction | Small | Mid | Frontier | Constrained-label accuracy, precision/recall, JSON validity; [Claude Haiku 5.5 official use cases](https://platform.claude.com/docs/en/models/haiku-5-5/overview) and [GPT-4o mini model description](https://developers.openai.com/api/docs/models/gpt-4o-mini) |
| Summarisation | Small | Mid | Frontier | Factual consistency, omission rate, length; [LiveBench Language](https://livebench.ai/) is a broad proxy, not a summarization equivalence test |
| Code generation | Mid | Mid | Frontier | Executable tests, correctness and repository context; [LiveBench coding](https://livebench.ai/) / [Artificial Analysis coding-related index](https://artificialanalysis.ai/evaluations/artificial-analysis-intelligence-index) |
| RAG / Q&A | Mid | Mid | Frontier | Grounded answer accuracy, source attribution and hallucination rates; benchmark alone insufficient without corpus-specific eval |
| Agentic / multi-step | Frontier | Frontier | Frontier | Tool correctness, recovery after failure, long-horizon task success; [Mistral model selection](https://docs.mistral.ai/inference/model-selection) / [Claude model overview](https://platform.claude.com/docs/en/models/overview) / [LiveBench Agentic](https://livebench.ai/) |

**Judgment:** These minima intentionally err on the side of recommending a stronger model for open-ended tasks. They are **rules to test**, not verified per-model placements. In particular, a user's explicit quality requirement always overrides the "cheapest" opportunity.

## Model candidates and evidence status

Below are *candidate* placements for the models currently discussed in the TokenWise engine. **Each entry names the relevant task and evidence type; none constitutes proof of equivalent quality for an undisclosed customer workload.** Historical or deprecated models should generally be displayed only to estimate existing workloads, not as newly recommended destinations.

| Engine model ID | Tentative tier | Most defensible initial use-case investigation | Public source | What is missing before verified suggestion |
|---|---|---|---|---|
| `gpt-4.1` | Frontier (historical) | Instruction-following, coding, tool use | [OpenAI GPT-4.1](https://developers.openai.com/api/docs/models/gpt-4.1) | Deprecated; current availability + task-specific tests |
| `gpt-4.1-mini` | Mid (historical) | Interactive chat, instruction following | [OpenAI GPT-4.1 mini](https://developers.openai.com/api/docs/models/gpt-4.1-mini) | Deprecated; representative eval data |
| `gpt-4o-mini` | Small (historical) | Focused classification/tagging/extraction | [OpenAI GPT-4o mini](https://developers.openai.com/api/docs/models/gpt-4o-mini) | Deprecated; structured-label and factuality tests |
| `claude-opus-4-5-20251101` | Frontier (historical) | Complex reasoning / coding | [Claude model overview](https://platform.claude.com/docs/en/models/overview) | Deprecated; exact-version task accuracy |
| `claude-sonnet-4-6` | Mid | Coding assist, chat, RAG | [Claude pricing and model docs](https://platform.claude.com/docs/en/models/overview) | Per-task quality thresholds and evaluation data |
| `claude-haiku-4-5-20251001` | Small | Fast classification/extraction | [Claude Haiku 4.5](https://platform.claude.com/docs/en/models/haiku-4-5/overview) | Legacy; compare latest Haiku and test schema fidelity |
| `gemini-2.5-flash-lite` | Small | High-volume classification and brief summaries | [Gemini model pricing and description](https://ai.google.dev/gemini-api/docs/pricing) | Task-specific evaluations; version/availability |
| `mistral-large-4` | Frontier (provisional) | Agentic coding / complex tool use | [Mistral model selection](https://docs.mistral.ai/inference/model-selection) | Compare with other frontier models on same tasks; no equivalence guarantee |
| `mistral-small-4` | Mid | Mixed instruction/reasoning/coding | [Mistral model selection](https://docs.mistral.ai/inference/model-selection) | Held-out task success and output-token comparison |
| `ministral-3-3b` | Small | Bounded classification/tagging | [Mistral pricing and model listing](https://docs.mistral.ai/inference/pricing) | Official task evidence and tests; endpoint ID verification |
| `deepseek-v4-pro` | Frontier (provisional) | Complex reasoning and advanced tasks | [DeepSeek model documentation](https://api-docs.deepseek.com/quick_start/pricing/) | Task-specific benchmark, context/latency requirements |
| `deepseek-flash` | Mid (provisional) | Classification, chat, reasoning | [DeepSeek model documentation](https://api-docs.deepseek.com/quick_start/pricing/) | Do not automatically treat Flash as a 'small' low-quality model; benchmark for each task |
| `openai/gpt-oss-120b` (Groq) | Mid (provisional) | General chat, reasoning | [Groq hosted model page](https://console.groq.com/docs/models) | Task-specific benchmark at the actual hosted configuration |
| `openai/gpt-oss-20b` (Groq) | Small (provisional) | Bounded extraction and routing | [Groq hosted model page](https://console.groq.com/docs/models) | Task-specific benchmark at the actual hosted configuration |

**Critical inconsistency to fix:** The Step 4.1 code assigns `deepseek-flash` a `small` tier, while this assessment flags its task tier as **unverified**. Do not retrofit a favorable tier just to produce savings. Update `modelQuality.ts` to a validated per-task map when real evidence exists.

## Broader independent benchmarks

1. [Artificial Analysis LLM Leaderboard](https://artificialanalysis.ai/leaderboards/models) compares models using capability, cost, and speed. Its [Intelligence Index methodology](https://artificialanalysis.ai/evaluations/artificial-analysis-intelligence-index) combines challenging assessments including coding and knowledge work. A combined score is not a guarantee for extraction or RAG task accuracy.
2. [LiveBench](https://livebench.ai/) provides separately inspectable task categories, including reasoning, coding, mathematics, data analysis, and instruction following. Use matching categories rather than only the overall score.
3. [Claude model overview](https://platform.claude.com/docs/en/models/overview) explicitly distinguishes Fable's demanding reasoning, Opus's long-running coding, Sonnet's balanced capabilities, and Haiku's high-volume classification/extraction/routing suitability.
4. [Mistral model-selection guide](https://docs.mistral.ai/inference/model-selection) describes Large 4 for agentic coding use and Small 4 as an efficient mixed instruct/reasoning/coding model.
5. [OpenAI GPT-4.1 family guidance](https://developers.openai.com/api/docs/guides/latest-model?model=gpt-4.1) discusses instruction-following, coding and tool use, while also noting legacy status. It is not evidence that a historical model equals the latest frontier model.

**Evidence limitation:** The accessible public material does not establish a validated per-task winner for *every* catalog entry across chat, extraction, summarisation, coding, RAG, and agentic work. Explicitly record that limitation rather than manufacturing benchmark scores.

## Validation protocol before enabling final recommendations

1. Build a held-out, consented sample of real tasks for each workload category (with sensitive data removed). Store sample count, source, and evaluation date.
2. Pin model IDs, prompts, temperatures, tool settings and other relevant inference settings; run both the current and candidate models on the **same** inputs.
3. For classification/extraction, check exact schema validity and label metrics; for summarisation, factual consistency; for coding, automated tests; for RAG, attribution and citation correctness; for agents, task completion and tool failures.
4. Establish user-accepted minimum accuracy and reliability thresholds by task. Flag inconclusive results rather than force a tier placement.
5. Measure input/output/thinking token differences, latency, provider availability and actual per-request cost. Cache and batch eligibility must be validated independently.
6. Add a row per `(model ID, task type)` containing **tier, evidence URL, evaluation date, task metric, and limitations**. Only then update the engine's allowlist for verified recommendations.
7. In the UI, label unvalidated routes as **hypothetical scenarios requiring testing**, never 'same performance guaranteed'.

## Quality-versus-price trade-offs and routing policy

- No automatic model downgrade on price alone.
- Routing's assumed 70% 'easy' request share is **not measured** and must be displayed as an assumption; routing quality requires an actual rule/classifier and task-level fallback.
- A model with strong general reasoning scores may still fail constrained JSON, citation grounding, or domain-specific terminology.
- Changing provider may change tokenizer behavior or billing categories. Recalculate token counts where possible.
- If quality evidence is missing, present only baseline, provider-supported caching/batching, and an explicitly qualified Meterline scenario; leave cross-model replacement disabled.


