# TokenWise — Model Quality Tiers

## Purpose

TokenWise uses model quality classifications to identify potential lower-cost alternatives for different LLM workloads.

Model selection considers both the user's quality requirement and the task being performed.

## Quality Categories

### Frontier

Models intended for workloads requiring strong reasoning and advanced capabilities.

### Mid-tier

Models considered for workloads balancing capability, cost, and latency.

### Small

Lightweight models considered for simpler, high-volume tasks.

## Provisional Task Requirements

| Task | Minimum development tier |
|---|---|
| Chat | Mid |
| Classification / Extraction | Small |
| Summarisation | Small |
| Code generation | Mid |
| RAG / Q&A | Mid |
| Agentic / Multi-step | Frontier |

These are initial engineering assumptions. They are not benchmark results.

## Model Classification Policy

Before a model can be presented as a verified recommendation:

1. Its provider documentation must confirm the relevant capabilities.
2. Its quality must be evaluated against the target task.
3. Its classification must include a public benchmark, leaderboard, or provider documentation reference.
4. Important trade-offs must be disclosed.
5. Model availability and pricing must be checked.

## Known Limitations

- Model performance varies across task categories.
- Price alone does not demonstrate equivalent quality.
- Routing introduces additional operational complexity.
- Lower-cost alternatives may produce different token counts.
- Current development classifications require further verification.

## References

- OpenAI API models and pricing: https://developers.openai.com/api/docs/pricing
- Anthropic model documentation: https://platform.claude.com/docs/en/models/overview
- Google Gemini models: https://ai.google.dev/gemini-api/docs/models
- Mistral model selection: https://docs.mistral.ai/inference/model-selection
- DeepSeek API documentation: https://api-docs.deepseek.com/quick_start/pricing/
- Groq supported models: https://console.groq.com/docs/models

## Next Validation Step

Replace provisional classifications with evidence-backed assessments for each model and supported task.