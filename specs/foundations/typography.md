---
foundation: typography
status: partial
dtcg_source: tokens/definitions/typography.json
verified_dtcg: 2026-10-29
verified_figma: not_applicable
verification_method: >-
  DTCG — direct reading of tokens/definitions/typography.json (2026-10-29).
  context/foundation-spark.md §Typography foundations (2026-10-29).
  Figma text styles — entity distinct from Figma Variables, outside the scope
  of the 2026-10-29 pilot. No Figma verification for this foundation.
---

# Foundation — Typography

> **Status:** partial
> **Canonical source:** [tokens/definitions/typography.json](https://github.com/leboncoin/spark-tokens)
> **DTCG verification:** 2026-10-29
> ⚠️ Figma text styles are an entity distinct from Variables — they were not verified in this Personal OS.

---

## Overview

Spark defines 16 DTCG typographic styles split into 3 groups: **Title**, **Content**, **Action**.

Part themes font: **Nunito Sans**. Source: DTCG `$description` · `context/foundation-spark.md` §Typography foundations.

Typographic styles are not exposed as CSS custom properties — they are consumed via utility classes (web) and native tokens on the native platforms. Source: DTCG `$description`.

---

## Usage

NOT_DOCUMENTED — no additional specific usage rule identified in the sources consulted.

---

## Tokens

**DTCG total: 16 tokens** (6 title + 8 content + 2 action)

Canonical source: [`tokens/definitions/typography.json`](https://github.com/leboncoin/spark-tokens) · verification 2026-10-29

### Title — 6 tokens

All Bold 700, Nunito Sans. Decreasing size from `display-1` to `subhead`.

DTCG names: `typography.title.display-1`, `.display-2`, `.display-3`, `.headline-1`, `.headline-2`, `.subhead`

Values (size, line height): in [`tokens/definitions/typography.json`](https://github.com/leboncoin/spark-tokens).

### Content — 8 tokens

DTCG names: `typography.content.body-1`, `.body-1-highlight`, `.body-2`, `.body-2-highlight`, `.caption`, `.caption-highlight`, `.small`, `.small-highlight`

> ✅ **`content.small` and `content.small-highlight` are present in the DTCG** — direct verification 2026-10-29.
> A mention in `specs/foundations/README.md` (initial version) indicated their absence — this spec constitutes the reference correction.

Weight rule (source: `tokens/definitions/typography.json`):
- Regular 400 for the standard tokens (body-1, body-2, caption, small)
- Bold 700 for the `-highlight` ones
- **Exception: `content.small-highlight` = Medium 500** (not 700)

### Action — 2 tokens

| DTCG token | Note |
|---|---|
| `typography.action.callout` | ⚠️ fontWeight = placeholder — see §Governance |
| `typography.action.body-1-link-highlight` | Bold 700, 16px — underline documented in DTCG `$description` |

---

## Additional styles (ZH Typography 4111823)

ZH documents Figma text styles absent from the DTCG or not captured in the DTCG spec above. Source: ZH Typography page 4111823 (2026-10-30).

### Expanded variants — DEPRECATED

> ⚠️ **Expanded variants are deprecated.** Do not use them. They are documented here for historical context only.
> Affected: Display 1/2/3 Expanded, Headline 1/2 Expanded, Subhead Expanded.

### Link styles — 6 text styles

ZH documents link styles that add to the standard Body/Caption styles. DTCG status: not confirmed in `tokens/definitions/typography.json` — present only as Figma text styles.

| Name | Weight | Size | Line height |
|---|---|---|---|
| Body 1 Link | Regular 400 | 16px | 24px |
| Body 1 Link Highlight | Bold 700 | 16px | 24px |
| Body 2 Link | Regular 400 | 14px | 100% |
| Body 2 Link Highlight | Bold 700 | 14px | 20px |
| Caption link | Regular 400 | 12px | 16px |
| Caption Link Highlight | Bold 700 | 12px | 16px |

> DTCG only documents `typography.action.body-1-link-highlight`. The other link styles are to be verified in `tokens/definitions/typography.json`.

### Vertical spacing rules (ZH guidelines)

These rules apply to the typographic layout. The values reference the Spacing tokens.

| Context | Elements | Spacing |
|---|---|---|
| Between sections | Headline 1 → Headline 1 | `3xl` (40px) |
| Between sections | Headline 2 → Headline 2 | `2xl` (32px) |
| Between sections | Headline 2 → Subhead | `lg` (16px) |
| Title → text | Headline 1 → Body | `2xl` (24px) |
| Title → text | Headline 2 → Body | `md` (8px) |
| Between texts | Body 1 → Body 1 | `md` (8px) |
| Between texts | Caption → Caption | `sm` (4px) |

---

## Figma

Typographic styles in Figma are **text styles** — entities distinct from Variables (collections `🎨 Colors`, `📐 Spacing`…).

The 2026-10-29 pilot covered Variables exclusively. Text styles were not verified.

> ⚠️ **Figma typography verification: NOT_VERIFIED.**
> No correspondence between Figma text styles and DTCG tokens can be concluded without direct verification.

---

## Platforms

| Aspect | Status | Source |
|---|---|---|
| Part font — web | Nunito Sans (DTCG `$description`) | `tokens/definitions/typography.json` |
| Part font — iOS | SF Pro Display / SF Pro Rounded (DTCG `$description`) | `tokens/definitions/typography.json` |
| Pro font | Plus Jakarta Sans (DTCG `$description`) | `tokens/definitions/typography.json` |
| Part font — Android | UNVERIFIED — not documented in this Personal OS | — |
| `action.callout` — Android | Bold 700 (DTCG `$extensions.spark`) | `tokens/definitions/typography.json` |
| `action.callout` — iOS | Medium 500 (DTCG `$extensions.spark`) | `tokens/definitions/typography.json` |
| `action.callout` — web | Not defined (DTCG `$description`) | `tokens/definitions/typography.json` |
| Title/Content styles — Android/iOS | UNVERIFIED — repos not consulted in this Personal OS | — |

> ⚠️ The presence of a font or weight in the DTCG does not constitute confirmation of native implementation.
> Platform verification requires consulting `github-spark-android` and `github-spark-ios`.

---

## Accessibility

NOT_VERIFIED — no specific accessibility requirement verified in the sources consulted for this foundation.

---

## Governance — Action/Callout

> ⚠️ **`typography.action.callout` — fontWeight = documented placeholder**
>
> The DTCG value `fontWeight: "400"` is explicitly a placeholder.
> The DTCG `$description` states: "fontWeight undefined on web / Bold 700 on Android / Medium on iOS."
>
> | Platform | Weight according to DTCG `$extensions.spark.platform_weight` |
> |---|---|
> | Web | `undefined` |
> | Android | `700` (Bold) |
> | iOS | `500` (Medium) |
>
> Source: `tokens/definitions/typography.json` `$description` · `$extensions.spark.platform_weight`
>
> Do not use 400 as the web reference. The web production value is not documented in this Personal OS.

---

## Sources

| Source | Type | Verif. date | Note |
|---|---|---|---|
| `tokens/definitions/typography.json` | Canonical DTCG | 2026-10-29 | Read directly |
| `context/foundation-spark.md` §Typography | Narrative | 2026-10-29 | Read directly |
| MCP Storybook | Truth source 1 | — | Not consulted |
| `github-spark-android` | Truth source 2 | — | Not consulted |
| `github-spark-ios` | Truth source 3 | — | Not consulted |
