---
foundation: shadow
status: partial
dtcg_source: tokens/definitions/shadow.json
verified_dtcg: 2026-10-29
verified_figma: not_verified
verification_method: >-
  DTCG — direct reading of tokens/definitions/shadow.json (2026-10-29).
  context/foundation-spark.md §Shadow foundations (2026-10-29).
  Figma effect styles — entity distinct from Figma Variables, outside the scope
  of the 2026-10-29 pilot. Collection 🫥 Dim (6 variables) READ_VERIFIED (count only).
---

# Foundation — Shadow

> **Status:** partial
> **Canonical source:** [tokens/definitions/shadow.json](https://github.com/leboncoin/spark-tokens)
> **DTCG verification:** 2026-10-29
> ⚠️ Figma effect styles not verified. The `🫥 Dim` collection is READ_VERIFIED (count only) — correspondence with the shadows not established.

---

## Overview

Spark defines 5 shadow levels and 5 inset variants. All reference `{color.shadow}`, resolved at the theme level.

Value of `{color.shadow}` in Part Light: `rgba(108, 129, 157, 0.5)` — source: `context/foundation-spark.md` §Cross-cutting tokens.
Value in the other themes (Part Dark, Contrast): not read in this Personal OS.

**Structural note:**
- **Web**: CSS `box-shadow`
- **Android**: Material Design elevation system — distinct architecture, not mapped to the DTCG in this Personal OS
- **iOS**: UIKit/SwiftUI APIs — distinct architecture, not mapped to the DTCG in this Personal OS

The DTCG `$description` mentions conceptual correspondences ("elevation 1"…) — they do not constitute a verified technical equivalence.

---

## Usage

NOT_DOCUMENTED — no additional specific usage rule identified in the sources consulted.

---

## Tokens

**DTCG total: 10 tokens** (5 shadow + 5 shadow-inset)

Canonical source: [`tokens/definitions/shadow.json`](https://github.com/leboncoin/spark-tokens) · verification 2026-10-29

### Shadow — 5 levels

DTCG names: `shadow.xs`, `shadow.sm`, `shadow.md`, `shadow.lg`, `shadow.xl`

Common properties: `offsetX = 0px`, `spread = 0px`, `inset = false`, `color = {color.shadow}`.
Increasing `offsetY` and `blur`: xs (1px/2px) → xl (12px/24px). Exact values in [`tokens/definitions/shadow.json`](https://github.com/leboncoin/spark-tokens).

### Shadow Inset — 5 levels

DTCG names: `shadow-inset.xs`, `shadow-inset.sm`, `shadow-inset.md`, `shadow-inset.lg`, `shadow-inset.xl`

Same values as the non-inset shadows, with `inset = true`.

> The DTCG `$description` specifies: "Use only when confirmed per component."

---

## Tailwind CSS nomenclature (ZH Elevation 4253222)

ZH documents the shadows under Tailwind names distinct from the DTCG names. The correspondence below is **inferred** (not verified in the code) — values from ZH.

| DTCG (`shadow.*`) | Tailwind (`drop-shadow-*`) | Light — CSS value | Dark — CSS value |
|---|---|---|---|
| `shadow.xs` | `drop-shadow-sm` | `0 1px 2px 0 rgba(108 129 157 / 0.50)` | `0 1px 2px 0 rgba(0 0 0 / 0.50)` |
| `shadow.sm` | `drop-shadow` *(no suffix)* | `0 4px 8px 0 rgba(108 129 157 / 0.50)` | `0 4px 8px 0 rgba(0 0 0 / 0.50)` |
| `shadow.md` | `drop-shadow-md` | `0 6px 12px 0 rgba(108 129 157 / 0.50)` | `0 6px 12px 0 rgba(0 0 0 / 0.50)` |
| `shadow.lg` | `drop-shadow-lg` | `0 8px 16px 0 rgba(108 129 157 / 0.50)` | `0 8px 16px 0 rgba(0 0 0 / 0.50)` |
| `shadow.xl` | `drop-shadow-xl` | `0 12px 24px 0 rgba(108 129 157 / 0.50)` | `0 12px 24px 0 rgba(0 0 0 / 0.50)` |
| *(CSS utility)* | `drop-shadow-none` | `none` | `none` |

> ⚠️ **Mapping INFERRED** — correspondence between DTCG and Tailwind names not verified in `packages/utils/theme`. To be confirmed via Storybook (priority 1 source).
> Dark shadows: `rgba(0 0 0 / 0.50)` replaces `rgba(108 129 157 / 0.50)`. `{color.shadow}` in the Part Dark theme not read in this Personal OS.
> Android note: Android shadows are dynamic and use Material elevation properties — distinct architecture.

---

## Figma

Shadows are generally implemented as **effect styles** in Figma — entities distinct from Figma Variables. The 2026-10-29 pilot covered Variables. Effect styles were not verified.

> ⚠️ **Figma shadows verification: NOT_VERIFIED.**
> No conclusion on the correspondence between Figma effect styles and DTCG tokens can be drawn without direct verification.

### Collection `🫥 Dim` (READ_VERIFIED, count only)

6 variables (count READ_VERIFIED, 2026-10-29 pilot). Names and correspondences: **not confirmed**.

> ⚠️ **FIGMA_EVIDENCE_NOT_VERSIONED**
> No mapping can be concluded from the count alone.

No shadow binding confirmed in the Button pilot (node `1:54`).

---

## Platforms

| Aspect | Status |
|---|---|
| Web CSS shadow | DTCG defines the tokens — CSS implementation not independently verified in this Personal OS |
| `{color.shadow}` — Part Light | `rgba(108, 129, 157, 0.5)` — `context/foundation-spark.md` §Cross-cutting tokens |
| `{color.shadow}` — other themes | Not read in this Personal OS |
| Android elevation | Distinct Material system — DTCG correspondence not verified |
| iOS shadow | Distinct UIKit/SwiftUI APIs — DTCG correspondence not verified |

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
| `tokens/definitions/shadow.json` | Canonical DTCG | 2026-10-29 | Read directly |
| `context/foundation-spark.md` §Shadow | Narrative | 2026-10-29 | Read directly |
| `tokens/themes/part-light.json` | Canonical DTCG | 2026-10-08 | Part Light `color.shadow` value resolved |
| Figma Variables pilot (`use_figma`) | Plugin API | 2026-10-29 | FIGMA_EVIDENCE_NOT_VERSIONED — `🫥 Dim` count only |
| MCP Storybook | Truth source 1 | — | Not consulted |
