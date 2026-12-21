# TokenWise — PRICING_SOURCES.md

**Research check:** 2026-12-21 (IST)  
**Currency / unit:** USD per **1 million input or output text tokens** unless otherwise noted.  
**Scope:** Provider list prices, not a guarantee of regional, account-specific, enterprise, long-context, priority, tool, or tax-inclusive bills. Prices and availability must be rechecked immediately before submission.

## How these numbers are used

The base monthly estimate is `requests/month × (average input tokens × input rate + average output tokens × output rate) / 1,000,000`. The model switch or routing strategy is selected before caching and batch costs are calculated. The fictional Meterline committed-capacity scenario is a stated **additional flat 20% reduction of the remaining eligible list-price bill**; it is **not** a provider-published discount. Do not add independent scenario savings together.

The table documents the **models mentioned across TokenWise Steps 4.1–4.3**. Some are legacy or deprecated. A documented price is not proof that a model should be offered as a new recommendation. Model identifiers and pricing sources should match `server/src/data/modelPricing.ts` exactly. Do not silently substitute the OpenAI first-party rate for the same open-weight model served by Groq.

## Provider pricing ledger

`—` means no supported rate was established in this research; it is **not zero**. Cache columns show **cache-read / cache-hit** rates; cache writes may carry a separate price.

| Provider (billing endpoint) | Engine model ID | Input | Cache read | Output | Source and interpretation | Status / caution |
|---|---|---:|---:|---:|---|---|
| OpenAI | `gpt-4.1` | $2.00 | $0.50 | $8.00 | [OpenAI pricing](https://developers.openai.com/api/docs/pricing), standard text | Deprecated; do not promote as a new model |
| OpenAI | `gpt-4.1-mini` | $0.40 | $0.10 | $1.60 | [OpenAI pricing](https://developers.openai.com/api/docs/pricing), standard text | Deprecated |
| OpenAI | `gpt-4o-mini` | $0.15 | $0.075 | $0.60 | [OpenAI pricing](https://developers.openai.com/api/docs/pricing), standard text | Deprecated; useful for estimating existing stacks |
| Anthropic | `claude-opus-4-5-20251101` | $5.00 | $0.50 | $25.00 | [Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing), 1st-party base | Deprecated; 5-min cache write $6.25, 1-hour $10 |
| Anthropic | `claude-sonnet-4-6` | $3.00 | $0.30 | $15.00 | [Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing), 1st-party base | 5-min cache write $3.75, 1-hour $6 |
| Anthropic | `claude-haiku-4-5-20251001` | $1.00 | $0.10 | $5.00 | [Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing), 1st-party base | Legacy; 5-min write $1.25, 1-hour $2 |
| Google Gemini | `gemini-2.5-flash-lite` | $0.10 | — | $0.40 | [Gemini pricing](https://ai.google.dev/gemini-api/docs/pricing), standard text/image/video input | Small model; cache storage cost must not be assumed zero |
| Mistral | `mistral-large-4` | $0.70 | $0.07 | $2.10 | [Mistral pricing](https://docs.mistral.ai/inference/pricing), standard | Model alias and region must be checked |
| Mistral | `mistral-small-4` | $0.15 | — | $0.60 | [Mistral pricing](https://docs.mistral.ai/inference/pricing), standard | No cached-input rate listed; do not estimate cache savings |
| Mistral | `ministral-3-3b` | $0.10 | — | $0.10 | [Mistral pricing](https://docs.mistral.ai/inference/pricing), standard | Provider publishes family name Ministral 3 (3B); verify endpoint ID |
| DeepSeek | `deepseek-flash` | $0.30 | $0.006 | $1.20 | [DeepSeek pricing](https://api-docs.deepseek.com/quick_start/pricing/), **peak** rates | Off-peak input/cache/output: $0.15 / $0.003 / $0.60 |
| DeepSeek | `deepseek-v4-pro` | $1.32 | $0.044 | $3.96 | [DeepSeek pricing](https://api-docs.deepseek.com/quick_start/pricing/), **peak** rates | Off-peak input/cache/output: $0.66 / $0.022 / $1.98 |
| Groq (hosted open-weight) | `openai/gpt-oss-120b` | $0.33 | — | $0.71 | [Groq models](https://console.groq.com/docs/models), hosted inference | Not OpenAI direct API pricing |
| Groq (hosted open-weight) | `openai/gpt-oss-20b` | $0.17 | — | $0.36 | [Groq models](https://console.groq.com/docs/models), hosted inference | Not OpenAI direct API pricing |

Prices in the above ledger were checked from the linked official pages on **2026-12-21**. Each row cites its first-party or hosting provider's pricing page. Where the provider has changed its product lineup, retain the row only to estimate **existing** usage until availability is revalidated.

## Current-lineup examples not yet integrated into the code

These demonstrate why Step 4.3's code catalog is **incomplete** against the assignment's flagship / mid / smallest requirement. **Do not claim integrated coverage until entries are added to the code and tests.**

| Provider | Current-lineup / additional example | Published input | Published output | Qualification |
|---|---|---:|---:|---|
| OpenAI | `gpt-6.3-astra` | $8.00 | $40.00 | Standard short-context; long-context and other tiers differ. [Source](https://developers.openai.com/api/docs/pricing) |
| OpenAI | `gpt-6.2-sol` | $2.00 | $10.00 | Standard short-context; long-context rules apply. [Source](https://developers.openai.com/api/docs/pricing) |
| OpenAI | `gpt-6-luna` | $0.10 | $0.50 | Standard short-context; model suitability remains untested for TokenWise tasks. [Source](https://developers.openai.com/api/docs/pricing) |
| Anthropic | `claude-fable-5-2` | $8.00 | $40.00 | 1st-party base. [Source](https://platform.claude.com/docs/en/about-claude/pricing) |
| Anthropic | `claude-sonnet-5-5` | $2.00 | $10.00 | 1st-party base. [Source](https://platform.claude.com/docs/en/about-claude/pricing) |
| Anthropic | `claude-haiku-5-5` | $0.10 | $0.50 | **Only for prompts up to 100,000 tokens**; beyond that $0.50 / $2.50. [Source](https://platform.claude.com/docs/en/models/haiku-5-5/overview) |
| Google | `gemini-4-carbon` | $4.00 | $20.00 | Paid standard text usage; no free-tier option shown. [Source](https://ai.google.dev/gemini-api/docs/pricing) |
| Google | `gemini-4-neon` | $3.00 | $15.00 | Paid standard text usage. [Source](https://ai.google.dev/gemini-api/docs/pricing) |
| Google | `gemini-2.5-flash-lite` | $0.10 | $0.40 | Paid standard text usage. [Source](https://ai.google.dev/gemini-api/docs/pricing) |
| Mistral | `mistral-large-4` | $0.70 | $2.10 | Standard. [Source](https://docs.mistral.ai/inference/pricing) |
| Mistral | `mistral-small-4` | $0.15 | $0.60 | Standard. [Source](https://docs.mistral.ai/inference/pricing) |
| Mistral | Ministral 3 (3B) | $0.10 | $0.10 | Standard; verify API slug. [Source](https://docs.mistral.ai/inference/pricing) |
| DeepSeek | `deepseek-v4-pro` | $1.32 | $3.96 | Peak. [Source](https://api-docs.deepseek.com/quick_start/pricing/) |
| DeepSeek | `deepseek-flash` | $0.30 | $1.20 | Peak. [Source](https://api-docs.deepseek.com/quick_start/pricing/) |
| Groq | `openai/gpt-oss-120b` | $0.33 | $0.71 | Hosted open-weight. [Source](https://console.groq.com/docs/models) |
| Groq | `openai/gpt-oss-20b` | $0.17 | $0.36 | Hosted open-weight. [Source](https://console.groq.com/docs/models) |

**Coverage gaps:** DeepSeek's explicitly priced first-party lineup here contains only two models; Groq's publicly priced general chat subset here also does not establish a three-tier flagship/mid/small taxonomy. Do not invent a third rate or classify models without evidence. Extend with another legitimately published provider/hosted model and document the exact billing endpoint if needed.

## Discount and cache accounting

- **Anthropic:** See [official pricing](https://platform.claude.com/docs/en/about-claude/pricing) for 5-minute write (1.25× base), 1-hour write (2× base), and cache read; batch requests generally have a 50% discount. Do not treat all repeated tokens as hits, and include cache writes.
- **Google:** The [Gemini pricing page](https://ai.google.dev/gemini-api/docs/pricing) describes 50% batch savings for eligible paid workloads, but cache creation/storage and model-specific rates must be considered.
- **DeepSeek:** The [DeepSeek table](https://api-docs.deepseek.com/quick_start/pricing/) has peak and off-peak price pairs; the code currently uses **peak** baseline rates and must not claim additional off-peak savings until explicitly modeled.
- **Mistral / Groq / OpenAI:** Apply cache and batch reductions only where the exact model, service tier, and official rate have been confirmed. A blank rate is not a discount.
- **Meterline:** An *assignment-only fictional 20%* discount is applied to the amount remaining **after** the chosen model strategy, caching and batch measures. This should appear separately from provider-published savings.

## Known numerical limitations to disclose

1. Different models may consume different numbers of input, output, and thinking tokens on the same task; TokenWise currently assumes token counts remain constant when switching.
2. Long-context, latency/priority, images/audio, tool calls, cache entry/TTL, storage, minimum prompt sizes, regional processing, free credits, and taxes are not fully modeled.
3. A repeated prefix percentage is **not** a measured cache hit rate; the current unified engine assumes an 80% hit fraction of eligible tokens. Cache-write overhead might outweigh savings for some workloads.
4. Routing assumes 70% of requests are easy; until validated by a task classifier and held-out evaluation, it is a hypothetical scenario only.
5. The current engine uses one tier per model, but the assignment requires quality tiers **per task**. See `MODEL_TIERS.md`; recommendation output must remain provisional or disabled until evidence and code agree.
6. Re-run the official pricing checks, algorithm tests, and availability check before final submission, and update the checked date on every changed row.
