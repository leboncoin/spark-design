---
component: progress-bar
status: zh-draft
zh_source: 4382487
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/89544a
platforms: [web, android, ios]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/progress-bar.png">
  <img alt="progress-bar" src="assets/light/progress-bar.png">
</picture>

# Component — Progress Bar

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook `components-progress` (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Progress bar indicating the progress of a task or process over time. Available on Web, Android and iOS.

> **Meter vs Progress Bar distinction:**
> - `Progress Bar` → ongoing task, evolves over time
> - `Meter` → current state or level at a given moment

---

## Anatomy

- A — Track (bar background, 100%)
- B — Indicator (active bar according to progress)
- C — Stop Indicator (Android only)

---

## Types & Variants

### Variants
- `Determinate` — known progress, bar advances up to 100%
- `Indeterminate` — unknown progress, looping animation

---

## Sizes

| Element | Height | Width |
|---|---|---|
| Track | 4px | Flexible |

---

## States

### Shapes
- `Rounded-none` — square corners *(default)*
- `Rounded-sm` — slightly rounded corners

### Animation
- `Indeterminate`: looping animation
- `Determinate`: advances according to the value

---

## Accessibility

- `aria-valuenow` for the current value (Determinate)
- `aria-valuemin` and `aria-valuemax` required
- Do not rely on color alone

---

## Usage

### When to use
- Upload, download, multi-step form submission
- Lengthy process whose completion the user is waiting for

### When NOT to use
- Displaying a static level or score → use `Meter`
- If loading is instantaneous (< 300ms)

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | — |
| Android | ✅ | Stop Indicator available |
| iOS | ✅ | — |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 4382487 | ZH documentation | 2026-10-30 | HIGH |
