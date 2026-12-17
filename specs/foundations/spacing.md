---
foundation: spacing
status: partial
dtcg_source: tokens/definitions/spacing.json
verified_dtcg: 2026-10-29
verified_figma: 2026-10-29
verification_method: >-
  DTCG — direct reading of tokens/definitions/spacing.json (2026-10-29).
  context/foundation-spark.md §Spacing foundations (2026-10-29).
  Figma — Plugin API use_figma pilot 2026-10-29 (FIGMA_EVIDENCE_NOT_VERSIONED):
  collection 📐 Spacing READ_VERIFIED (7 variables, names not confirmed).
  Button bindings — 3 spacing variables confirmed, specific tokens not identified.
---

# Foundation — Spacing

> **Status:** partial
> **Canonical source:** [tokens/definitions/spacing.json](https://github.com/leboncoin/spark-tokens)
> **DTCG verification:** 2026-10-29
> ⚠️ CSS custom properties not defined — utility classes only (web). Source: DTCG `$description`.

---

## Overview

Spark defines 14 spacing tokens. Values in `rem`, `px` equivalents in the DTCG.

| Group | Tokens | DTCG status |
|---|---|---|
| Stable | `none`–`4xl` (8 tokens) | `stable` |
| Experimental | `5xl`–`10xl` (6 tokens) | `experimental` |

CSS custom properties: not defined — consumption via utility classes on web, native tokens on the platforms. Source: DTCG `$description`.

The DTCG statuses (`stable`, `experimental`) are declarations of the source. The native Android/iOS implementation has not been independently verified in this Personal OS.

---

## Usage

NOT_DOCUMENTED — no additional specific usage rule identified in the sources consulted.

---

## Tokens

**DTCG total: 14 tokens**

Canonical source: [`tokens/definitions/spacing.json`](https://github.com/leboncoin/spark-tokens) · verification 2026-10-29

### Stable tokens — DTCG status `stable`

`spacing.none`, `spacing.sm`, `spacing.md`, `spacing.lg`, `spacing.xl`, `spacing.2xl`, `spacing.3xl`

DTCG `$description`: "confirmed all platforms". The native implementation has not been independently verified in this Personal OS.

`spacing.4xl` — DTCG status `stable`. DTCG note:
- Web: stable
- iOS: no named alias beyond `3xl` in the iOS code
- Android: note present in the DTCG — independent verification not conducted

Exact values in [`tokens/definitions/spacing.json`](https://github.com/leboncoin/spark-tokens).

### Experimental tokens — DTCG status `experimental`

`spacing.5xl`, `spacing.6xl`, `spacing.7xl`, `spacing.8xl`, `spacing.9xl`, `spacing.10xl`

Status `experimental` according to DTCG `$extensions.spark.status`. Do not use in production without DS Owner validation.

---

## Figma

Collection **`📐 Spacing`** (READ_VERIFIED, 2026-10-29 pilot):
- 1 mode, **7 variables** (count READ_VERIFIED)
- Names, values and correspondences with the DTCG tokens: **not confirmed in the pilot**

> ⚠️ **FIGMA_EVIDENCE_NOT_VERSIONED**
> No mapping can be concluded from the variable count alone.

### Button bindings (2026-10-29 pilot)

3 spacing variables bound on `Button Primary/Main/Filled/Large/Default` (node `1:54`):
- Item spacing → var `17759:42427`
- Padding H → var `17759:42428`
- Padding V → var `17759:42423`

The names of the corresponding tokens are not identified in the pilot. The binding exists — the specific tokens remain UNVERIFIED.

---

## Platforms

| Tokens | DTCG status | Native verification in this Personal OS |
|---|---|---|
| `none`–`3xl` | `stable` — DTCG `$description`: "confirmed all platforms" | Not independently verified |
| `4xl` | `stable` (DTCG) — iOS: no named alias; Android: DTCG note | Not independently verified |
| `5xl`–`10xl` | `experimental` (DTCG) | Not verified |
| CSS custom properties | Not defined — web only | N/A |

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
| `tokens/definitions/spacing.json` | Canonical DTCG | 2026-10-29 | Read directly |
| `context/foundation-spark.md` §Spacing | Narrative | 2026-10-29 | Read directly |
| `archive/migration/token-inventory-2026-10-07.md` | Audit | 2026-10-29 | 8 stable spacings as of 2026-10-07 |
| Figma Variables pilot (`use_figma`) | Plugin API | 2026-10-29 | FIGMA_EVIDENCE_NOT_VERSIONED — 7 vars, names not confirmed |
| MCP Storybook | Truth source 1 | — | Not consulted |
