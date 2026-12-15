---
component: combobox
status: zh-draft
zh_source: 6967284
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/3564d6
platforms: [web, android, ios]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/combobox.png">
  <img alt="combobox" src="assets/light/combobox.png">
</picture>

# Component — Combobox

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook `components-combobox` (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Input field combined with a list of filterable suggestions. Supports single and multiple selection. Available on Web, Android and iOS.

---

## Anatomy

Not documented in ZH.

---

## Types & Variants

### Modes
- `Dropdown + filter` — dropdown list with filter
- `Input + suggestions` — free field with suggestions

### Filter modes
- `auto`
- `strict`
- `none`

### Multi-selection
- Web: adaptive or fixed height
- Android: chips displayed outside the field

### Chips (multi-selection)
- Intent `Neutral Tinted` only

---

## Sizes

Not documented in ZH.

---

## States

Not documented in ZH.

---

## Accessibility

Not documented in ZH.

### Content
- Default placeholder: "Choose"
- No results: "No results"

---

## Usage

### When to use
- Selection in a long list with the ability to filter
- Free input with contextual suggestions
- Multiple selection with visual representation (chips)

### When NOT to use
- Short list with no need for a filter → use Select or Dropdown
- Text input without a list → use Input

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | Storybook `components-combobox`; multi-selection adaptive/fixed height |
| Android | ✅ | Multi-selection chips displayed outside the field |
| iOS | ✅ | — |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 6967284 | ZH documentation | 2026-10-30 | HIGH |
