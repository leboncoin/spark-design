---
component: stepper
status: zh-draft
zh_source: 6903751
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/95f37c
platforms: [web, android, ios]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/stepper.png">
  <img alt="stepper" src="assets/light/stepper.png">
</picture>

# Component — Stepper

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook `components-stepper` (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Component used to enter or adjust a numeric value within a defined range via + and − buttons. Available on Web, Android and iOS.

---

## Anatomy

- A — Minus button (IconButton)
- B — Number value
- C — Plus button (IconButton)

---

## Types & Variants

### Web only
- `Readonly` — actions disabled
- `Custom range value` — percentages, units, monetary values (e.g. "12,00 €")
- `Custom implementation` — buttons with custom styles and icons

### Android only
- `Nudger` — simple +/−
- `Input` — editable (same as web)

---

## Sizes

| Dimension | Value |
|---|---|
| Height | 44px (single, consistent with FormField) |
| Width | Customizable depending on context |

---

## States

- Enabled
- Minus disabled (minimum value reached)
- Plus disabled (maximum value reached)
- Stepper disabled
- Error
- Alert
- Success

---

## Accessibility

- WAI-ARIA spinbutton pattern
- Label recommended as a unit (e.g. "Travelers" rather than "Number of travelers")
- Helper text must indicate the range and units (e.g. "Enter between 1 and 12")

### Keyboard navigation (web)
- `Tab`: focus on the input
- `ArrowUp`: increase the value
- `ArrowDown`: decrease the value
- `Home`: minimum value
- `End`: maximum value

### Keyboard navigation (apps)
- `Tab` / `Shift+Tab`: next/previous focus
- `Shift+ArrowUp`: increase
- `Shift+ArrowDown`: decrease
- `Enter`: submit the value

### Platform comparison
| Feature | Web | Android | iOS |
|---|---|---|---|
| Editable (input) | ✅ | ✅ | ❌ |
| Feedback (Error/Alert/Success) | ✅ | ✅ | ❌ |

---

## Usage

### When to use
- Numeric value with a defined range (e.g. number of travelers, age)
- Small incremental adjustments requiring few clicks
- Work around keyboard limitations on mobile

### When NOT to use
- Infinite range
- Fractional value
- Out-of-range or arbitrary value → use Input

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | Storybook `components-stepper`; editable, feedback available |
| Android | ✅ | `spark-android/components/stepper/`; long tap increments faster |
| iOS | ✅ | `spark-ios/components/Stepper/`; no editable input; value never empty (default 0); long tap increments faster |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 6903751 | ZH documentation | 2026-10-30 | HIGH |
