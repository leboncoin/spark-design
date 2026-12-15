---
component: meter
status: zh-draft
zh_source: 8102913
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/57e756
platforms: [web, android]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/meter.png">
  <img alt="meter" src="assets/light/meter.png">
</picture>

# Component — Meter

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook (priority 1 source — note: ZH links to `components-progresstracker`). This spec consolidates the ZH content.

---

## Overview

Progress bar displaying the current state or level of a value at a given moment (0–100%). Static, determinate, non-interactive. Available on **Web and Android** — iOS not available.

> **Meter vs Progress Bar distinction:**
> - `Meter` → current level or state (e.g. quality score, profile completion rate)
> - `Progress Bar` → ongoing task that evolves over time

---

## Anatomy

- A — Track (background, represents 100%)
- B — Indicator (active bar according to the % value)
- C — Label (optional) — descriptive text
- D — Value (optional) — numeric display (%, €, etc.)
- E — Min/Max values or Helper text (optional)

---

## Types & Variants

### Display variants
- `Meter only` — bar only
- `Value only` — numeric value only
- `Label + Value` — descriptive text + value
- `With Min/Max` — display of bounds for more clarity

---

## Sizes

| Element | Height | Width |
|---|---|---|
| Track | 8px (`md`) | Flexible |

### Shapes
- `Rounded-full` *(default)*
- `Rounded-none`

---

## States

Static by default, non-interactive.

### Animation (optional)
- Entry: progression from 0 to the final value
- Recommended duration: 600–900ms

---

## Accessibility

- `aria-valuenow`: decimal value between `aria-valuemin` and `aria-valuemax`
- Do not rely on color alone
- Text must adapt to OS accessibility settings (zoom)
- Zoom 200%: value and label remain readable

---

## Usage

### When to use
- Display a score or rate at a given moment (e.g. listing quality score, profile completeness)
- Single proportional value, non-comparative

### When NOT to use
- Comparing several values → use another component
- Precise or analytical data
- Values above 100% or multi-step processes
- Ongoing task → use `ProgressBar`

---

## Content guidelines

- **Value**: use `%` for ratios, round to the integer
- **Label**: `Body1` (or Custom), short and non-redundant
- **Helper text**: provides the context needed for understanding

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | — |
| Android | ✅ | `spark-android/.../progress/` |
| iOS | ❌ | Not available |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 8102913 | ZH documentation | 2026-10-30 | HIGH |
