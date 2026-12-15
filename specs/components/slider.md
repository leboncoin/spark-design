---
component: slider
status: zh-draft
zh_source: 4382559
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/25cceb
platforms: [web, android, ios]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/slider.png">
  <img alt="slider" src="assets/light/slider.png">
</picture>

# Component — Slider

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook `components-slider` (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Interactive component allowing the selection of a value or a range of values by moving a thumb along a track. Available on Web, Android and iOS.

---

## Anatomy

- A — Range (active portion between the values)
- B — Track (full rail representing the total range)
- C — Thumb (draggable handle)

---

## Types & Variants

- Default (single thumb)
- With Label/Value display (optional)

### Intents
- `Support` (default)
- `Main`
- `Accent`

---

## Sizes

| Element | Dimension |
|---|---|
| Track height | 4px |
| Track width | Flexible |
| Thumb | 24px |
| Active indicator | 32px with 1px outline-inside |

### Shape
- Track and Indicator: Rounded-sm

---

## States

- Default
- Hover / Pressed
- Focused
- Disabled

---

## Accessibility

- `role="slider"`
- `aria-valuemin`: minimum value
- `aria-valuemax`: maximum value
- `aria-valuenow`: current value
- `aria-valuetext` (recommended): human-readable value (e.g. "50%", "€20")
- Clearly visible focus, never remove without an alternative
- WCAG AA minimum contrast

### Keyboard navigation
- `Tab`: focus on the thumb
- `Left / Down Arrow`: decrease the value
- `Right / Up Arrow`: increase the value
- `Page Up / Page Down`: larger increment
- `Home`: minimum value
- `End`: maximum value

---

## Usage

### When to use
- Numeric, ordered value (e.g. 0–100)
- Progressive adjustment (volume, brightness, price)
- Useful immediate visual feedback
- Limited range that is easy to understand

### When NOT to use
- Exact value required → use Input
- Range too wide or abstract
- Non-continuous or very limited values → use Radio or Select
- Binary interaction → use Switch

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | Storybook `components-slider` |
| Android | ✅ | `spark-android/components/slider/` |
| iOS | ✅ | `spark-ios/components/Slider/` |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 4382559 | ZH documentation | 2026-10-30 | HIGH |
