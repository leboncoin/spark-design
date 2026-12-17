---
foundation: dim
status: zh-draft
zh_source: 4324075
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/08fa21
spec_drafted: 2026-10-30
dtcg_note: >-
  No tokens/definitions/dim.json file identified.
  The Dim tokens may be included in tokens/definitions/color.json — to be verified.
  The Figma collection 🫥 Dim (6 variables, READ_VERIFIED count) probably corresponds to this set.
---

# Foundation — Dim / Opacity

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ No dedicated DTCG file identified — values from ZH. Verify in `tokens/definitions/color.json` or `tokens/themes/`.

---

## Overview

Dim tokens apply an opacity (alpha) to elements: colors, texts, icons, entire components. They are **color-agnostic** — the opacity applies regardless of the hue.

Spark defines 6 Dim levels with fixed semantic intents. Brands can customize the % but the value must be **identical across all themes** (e.g.: Dim 3 = 40% in light AND dark).

---

## Tokens

| Name | Value | Semantic intent |
|---|---|---|
| `dim-1` | 72% | Text hierarchy |
| `dim-2` | 56% | Reduce emphasis on icons |
| `dim-3` | 40% | Disabled elements, deactivated components |
| `dim-4` | 16% | Low-priority elements; alternative to color containers with a better result in dark |
| `dim-5` | 8% | Pressed/ripple surfaces (when a color container is not possible) |
| `dim-full` | 0% | Fully transparent (opacity-0) |

Source: ZH Dim/Opacity page 4324075 (2026-10-30) — HIGH confidence.

> ⚠️ Dim has no strict restrictions. The intents above are documented examples, not absolute rules.

---

## Figma

The `🫥 Dim` collection in the DS Spark file (`NsGfE3UnbhEyAPpVf3B60P`) contains **6 variables** (READ_VERIFIED count, 2026-10-29 pilot). The names and correspondences with this set are not directly confirmed — count consistent with the 6 tokens above.

> ⚠️ **FIGMA_EVIDENCE_NOT_VERSIONED** — pilot results in the JSONL transcript only.

---

## Usage

### When to use

- `dim-1`: second text level to create visual hierarchy
- `dim-2`: secondary, lower-priority icons
- `dim-3`: any disabled state (element or component)
- `dim-4`: light translucent background; preferable to color containers for dark mode support
- `dim-5`: press or ripple visual feedback when color containers are not applicable

### When NOT to use

- Do not use Dim for the main background color — use Color Containers instead
- `dim-4` and `dim-5` must remain last-resort options after exhausting the alternatives with color containers

---

## Platforms

| Aspect | Web | Android | iOS |
|---|---|---|---|
| Implementation | DTCG / CSS opacity | NOT_VERIFIED | NOT_VERIFIED |
| Cross-theme consistency | Mandatory — same % light and dark | Mandatory | Mandatory |

---

## Accessibility

Using Dim alone does not guarantee sufficient contrast. Always combine it with other indicators (shape, text) for information-bearing elements.

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 4324075 | ZH documentation | 2026-10-30 | HIGH |
| Figma DS `🫥 Dim` — count only | Plugin API | 2026-10-29 | LOW (count only) |
| ZH Colors page 4111822 — §Dim | ZH documentation | 2026-10-30 | HIGH |
