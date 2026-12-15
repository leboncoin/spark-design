---
component: select
status: zh-draft
zh_source: 4382424
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/85c535
platforms: [web]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/select.png">
  <img alt="select" src="assets/light/select.png">
</picture>

# Component — Select

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook `components-select` (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Interactive element allowing the selection of an option from a collapsible list. Web only. Android and iOS use native solutions.

---

## Anatomy

- A — Trigger (button opening/closing the list)
- B — Value (selected value or placeholder)
- C — LeadingIcon (optional, decorative, left-aligned)
- D — Label (group, not focusable via arrow keys)
- E — Supporting text (helper, state, counter)

---

## Types & Variants

- `Default`
- `With leading icon`
- `Disabled item`
- `Group`

---

## Sizes

| Dimension | Value |
|---|---|
| Height | 44px |
| Width | 100% of the container |

### Shape
- Container: rounded-full
- Trigger: input border-radius token

---

## States

- Default
- Hovered
- Actived
- Error
- Alert
- Success
- Read-only (visible but not interactive)
- Disabled

---

## Accessibility

- Closed by default; opens on click or keyboard activation
- Disabled items are skipped in keyboard navigation
- The placeholder is not a substitute for the label (visible label required)

### Keyboard navigation
- `Tab`: focus into/out of the component
- `Enter / Space`: open or close
- `Arrow Down / Up`: navigate through the options
- `Home / End`: first/last option
- `Escape`: close without selecting

---

## Usage

### When to use
- 5 or more options in a predefined list
- Limited space (collapsible list preferable)
- Single selection required in a form

### When NOT to use
- 2 to 4 options → use RadioGroup or SegmentedControl
- Multiple selection → use CheckboxGroup
- Search/filtering → use Combobox

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | Storybook `components-select` |
| Android | ❌ | Not available — use Dropdown |
| iOS | ❌ | Not available — uses native BottomSheet |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 4382424 | ZH documentation | 2026-10-30 | HIGH |
