---
foundation: border-radius
status: partial
dtcg_source: tokens/definitions/radius.json
verified_dtcg: 2026-10-29
verified_figma: 2026-10-29
verification_method: >-
  DTCG — direct reading of tokens/definitions/radius.json (2026-10-29).
  context/foundation-spark.md §Border radius foundations (2026-10-29).
  Figma — Plugin API use_figma pilot 2026-10-29 (FIGMA_EVIDENCE_NOT_VERSIONED):
  collections ⚪ Radius and ⬜️ Corner Radius READ_VERIFIED (counts only).
  Button binding radius var 25611:13340 confirmed (node 1:54).
---

# Foundation — Border Radius

> **Status:** partial
> **Canonical source:** [tokens/definitions/radius.json](https://github.com/leboncoin/spark-tokens)
> **DTCG verification:** 2026-10-29
> ⚠️ Intentional `radius.xl` delta: 24px (web/iOS) vs 28dp Android — DTCG `$extensions.spark.platform_values`.

---

## Overview

Spark defines 6 scale tokens and 4 component aliases (CSS custom properties confirmed on web).

Intentional delta documented in the DTCG: `radius.xl` = 24px (web/iOS) vs 28dp (`extraLarge`) on Android.
Source: DTCG `$extensions.spark.platform_values` in `tokens/definitions/radius.json`.

Canonical values: [`tokens/definitions/radius.json`](https://github.com/leboncoin/spark-tokens)

---

## Usage

NOT_DOCUMENTED — no additional specific usage rule identified in the sources consulted.

---

## Tokens

**DTCG total: 10 tokens** (6 scale + 4 component aliases)

Canonical source: [`tokens/definitions/radius.json`](https://github.com/leboncoin/spark-tokens) · verification 2026-10-29

### Scale — 6 tokens

DTCG names: `radius.none`, `radius.sm`, `radius.md`, `radius.lg`, `radius.xl`, `radius.full`

> **`radius.xl` — intentional Android delta**
>
> - Web / iOS: 24px (DTCG `$value`)
> - Android: 28dp (`extraLarge`) — DTCG `$extensions.spark.platform_values`
>
> Delta documented in the DTCG and `context/foundation-spark.md`. Do not correct.

> **`medium` level (12dp) — Android only**
>
> Referenced in `context/foundation-spark.md` §Border radius as an Android Shape.kt level.
> Absent from the web/iOS DTCG nomenclature. Do not create a web equivalent without DS Owner validation.

### Component aliases — 4 tokens (web CSS custom properties)

| DTCG token | Reference | CSS custom property |
|---|---|---|
| `radius-component.button` | `{radius.full}` | `--radius-button` |
| `radius-component.chip` | `{radius.xl}` | `--radius-chip` |
| `radius-component.input` | `{radius.xl}` | `--radius-input` |
| `radius-component.tag` | `{radius.sm}` | `--radius-tag` |

CSS source: DTCG `$description` "confirmed in web source (packages/utils/theme/src/base.css)"

Native implementation of the aliases (Android/iOS): not documented in this Personal OS.

### Highlight variants

`rounded-highlight-sm/md/lg/xl` — confirmed in **design** (ZH Borders page 4225156, 2026-10-30).

| Name | Top-right corner | Top-left corner | Bottom-right corner | Bottom-left corner |
|---|---|---|---|---|
| `rounded-highlight-sm` | 4px | 4px | 4px | 0px |
| `rounded-highlight-md` | 8px | 8px | 8px | 0px |
| `rounded-highlight-lg` *(default)* | 16px | 16px | 16px | 0px |
| `rounded-highlight-xl` | 24px | 24px | 24px | 0px |

Usage: mainly for the `Tag`, `Image`, `Card` components (ZH source).

> Web code implementation: to be verified via Storybook (priority 1 source). ZH confirms the design — `context/foundation-spark.md` noted the absence of code confirmation (not re-read).

---

## Figma

The 2026-10-29 pilot confirmed the existence of two radius collections:

| Collection | Variables (count) | Modes | Verification |
|---|---|---|---|
| `⚪ Radius` | 6 | Mode 1 | READ_VERIFIED — count only |
| `⬜️ Corner Radius` | 4 | Default, Highlight | READ_VERIFIED — count only |

> ⚠️ **FIGMA_EVIDENCE_NOT_VERSIONED**
>
> The names, values and correspondences with the DTCG tokens were not read in the pilot.
> No mapping can be concluded from the variable counts alone.

### Button binding (2026-10-29 pilot)

Border radius bound on `Button Primary/Main/Filled/Large/Default` (node `1:54`):
- Radius var `25611:13340` — confirmed (4 corners)
- Owning collection: not identified in the pilot
- Corresponding DTCG token: UNVERIFIED

---

## Platforms

| Token / aspect | Web | Android | iOS |
|---|---|---|---|
| `radius.xl` | 24px (DTCG `$value`) | 28dp — DTCG `$extensions.spark` | 24px (DTCG `$value`) |
| Other scale tokens | See DTCG | `extraSmall` · `small` · `large` · `CircleShape` — DTCG `$description` | See DTCG |
| Component aliases (CSS) | ✅ web — DTCG `$description` | UNVERIFIED | UNVERIFIED |
| Highlight variants | Not confirmed on web | UNVERIFIED | UNVERIFIED |
| `medium` level (12dp) | Absent | NOT_IN_DTCG — historical mention | Absent |

> Android Shape.kt correspondences (source: [`tokens/definitions/radius.json`](https://github.com/leboncoin/spark-tokens) `$description` · verification 2026-10-29):
> `radius.sm → extraSmall` · `radius.md → small` · `radius.lg → large` · `radius.full → CircleShape` ·
> `radius.none` → Shape.kt name not specified in the DTCG; consult `$description` for the Android value.
> ANDROID_IMPLEMENTATION_NOT_VERIFIED — not verified directly in `github-spark-android` in this Personal OS.

> ⚠️ **`medium` level (12dp) — NOT_IN_DTCG**
> Absent from `tokens/definitions/radius.json`. Mentioned in `context/foundation-spark.md` §Border radius
> (historical reading only). Android implementation source not verified in this Personal OS.
> Do not create a web equivalent without DS Owner validation.

---

## Accessibility

NOT_VERIFIED — no specific accessibility requirement verified in the sources consulted for this foundation.

---

## Governance

`radius.xl` delta (24px web/iOS vs 28dp Android): intentional decision documented in the DTCG `$extensions.spark.platform_values` — see §Tokens.

NOT_DOCUMENTED — no other DS Owner decision (FROZEN, DEPRECATED) identified in the sources consulted as of 2026-10-29.

---

## Sources

| Source | Type | Verif. date | Note |
|---|---|---|---|
| `tokens/definitions/radius.json` | Canonical DTCG | 2026-10-29 | Read directly |
| `context/foundation-spark.md` §Border radius | Narrative | 2026-10-29 | Read directly |
| Figma Variables pilot (`use_figma`) | Plugin API | 2026-10-29 | FIGMA_EVIDENCE_NOT_VERSIONED — counts only |
| MCP Storybook | Truth source 1 | — | Not consulted |
| `github-spark-android` | Truth source 2 | — | Not consulted directly |
