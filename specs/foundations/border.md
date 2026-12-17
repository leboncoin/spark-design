---
foundation: border-width
status: partial
dtcg_source: tokens/definitions/border.json
verified_dtcg: 2026-10-29
verified_figma: 2026-10-29
verification_method: >-
  DTCG — direct reading of tokens/definitions/border.json (2026-10-29).
  context/foundation-spark.md §Border width foundations (2026-10-29).
  Figma — Plugin API use_figma pilot 2026-10-29 (FIGMA_EVIDENCE_NOT_VERSIONED):
  collection 🔲 Border Width READ_VERIFIED (5 variables, names not confirmed).
---

# Foundation — Border Width

> **Status:** partial
> **Canonical source:** [tokens/definitions/border.json](https://github.com/leboncoin/spark-tokens)
> **DTCG verification:** 2026-10-29
> ⚠️ Figma: 5 variables observed, 4 DTCG tokens defined — correspondence not established.

---

## Overview

Spark defines 4 border width tokens. Canonical values in [`tokens/definitions/border.json`](https://github.com/leboncoin/spark-tokens).

The DTCG source mentions "cross-theme, cross-platform" in the `$description`. The native implementation has not been independently verified in this Personal OS.

No component alias defined in the DTCG (unlike radius).

---

## Usage

NOT_DOCUMENTED — no additional specific usage rule identified in the sources consulted.

---

## Tokens

**DTCG total: 4 tokens**

Canonical source: [`tokens/definitions/border.json`](https://github.com/leboncoin/spark-tokens) · verification 2026-10-29

DTCG names: `border.none`, `border.sm` (1px), `border.md` (2px), `border.lg` (4px)

Full values and properties in the DTCG file.

No border width binding confirmed on the components inspected in the 2026-10-29 Figma pilot.

---

## Figma

Collection **`🔲 Border Width`** (READ_VERIFIED, 2026-10-29 pilot):
- 1 mode, **5 variables** (count READ_VERIFIED)
- Variable names and values: **not confirmed in the pilot**

> ⚠️ **FIGMA_EVIDENCE_NOT_VERSIONED**
>
> 5 Figma variables observed. 4 DTCG tokens defined.
> The correspondence between Figma variables and DTCG tokens is not established.
> No mapping can be concluded from the count alone.

---

## Platforms

| DTCG status | Native verification in this Personal OS |
|---|---|
| "Cross-theme, cross-platform" (DTCG `$description`) | Not independently verified |

The DTCG declaration does not constitute confirmation of native implementation. Consult `github-spark-android` and `github-spark-ios` for verification.

---

## Accessibility

NOT_VERIFIED — no specific accessibility requirement verified in the sources consulted for this foundation.

---

## Governance

NOT_DOCUMENTED — no DS Owner decision (FROZEN, DEPRECATED) identified in the sources consulted as of 2026-10-29.

---

## Sources

| Source | Type | Verif. date | Note |
|---|---|---|---|
| `tokens/definitions/border.json` | Canonical DTCG | 2026-10-29 | Read directly |
| `context/foundation-spark.md` §Border width | Narrative | 2026-10-29 | Read directly |
| Figma Variables pilot (`use_figma`) | Plugin API | 2026-10-29 | FIGMA_EVIDENCE_NOT_VERSIONED — 5 vars, names not confirmed |
| MCP Storybook | Truth source 1 | — | Not consulted |
