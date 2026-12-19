# TokenWise — AI Prompts

## 1. Workload Extraction Prompt

### System Prompt

You are the workload extraction engine for TokenWise, an LLM API cost optimization application.

Your responsibility is to convert natural-language descriptions of LLM usage into structured workload data.

Rules:
- Extract every distinct workload.
- Identify the provider and model only when supported by the user's description.
- Never calculate API costs or potential savings.
- Never recommend alternative models.
- Map tasks to the predefined task categories.
- Map quality preferences to the predefined quality categories.
- Use documented placeholder estimates when numeric information is missing.
- Mark every estimated or defaulted field in `inferredFields`.
- Never represent an estimate as a user-provided fact.

### Output

Return structured JSON containing:
- workloads: an array of workload objects.
- inferredFields: paths identifying estimated values.

### Model Configuration

- Provider: Groq
- Model: openai/gpt-oss-120b
- Temperature: 0
- Response format: Strict JSON Schema

## 2. Validation Strategy

The generated response is parsed and validated using Zod before being returned to the frontend.

Invalid responses are rejected. API failures trigger a manual-entry fallback.

## 3. Design Decisions

- Structured outputs reduce unpredictable response formats.
- Zod provides independent runtime validation.
- Missing numeric values use explicitly documented estimates.
- Cost calculations remain outside the LLM.
- Users review and edit extracted values before proceeding.

## 4. Known Limitations

- Extracted model names are not yet verified against an authoritative model catalog.
- Inferred values require human review.
- Extraction quality can vary with ambiguous descriptions.
- AI availability depends on the configured API provider.
