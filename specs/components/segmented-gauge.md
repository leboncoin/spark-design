---
component: segmented-gauge
status: zh-draft
zh_source: 7785152
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/71a76b
platforms: [web, android, ios]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/segmented-gauge.png">
  <img alt="segmented-gauge" src="assets/light/segmented-gauge.png">
</picture>

# Component — Segmented Gauge

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook `components-segmentedgauge` (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Segmented gauge displaying a value on a colored scale divided into segments. Non-interactive. Horizontal orientation only. Available on Web, Android and iOS.

---

## Anatomy

- A — Segment (3 to 5 segments)
- B — Active indicator (segment highlighted according to the value)

---

## Types & Variants

### Value types
- `Very good`
- `Good`
- `Medium`
- `Low`
- `Very low`
- `No data`
- `Custom`

---

## Sizes

| Size | Note |
|---|---|
| `small` | — |
| `medium` | — |

### Spacing between segments
- `sm` (4px) between each segment

---

## States

Non-interactive component — no hover/focus/pressed states.

---

## Accessibility

- Do not rely on color alone to communicate the value
- Provide a text alternative for screen readers

---

## Usage

### When to use
- Display a qualified rating or score (e.g. listing quality score)
- When the value is discrete and mapped to semantic levels

### When NOT to use
- Continuous and precise value → use `Meter` or `CircularMeter`
- Ongoing process → use `ProgressBar`

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | Horizontal only |
| Android | ✅ | Horizontal only |
| iOS | ✅ | Horizontal only |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 7785152 | ZH documentation | 2026-10-30 | HIGH |
