---
component: progress-tracker
status: zh-draft
zh_source: 5265526
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/549af2
platforms: [web, android, ios]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/progress-tracker.png">
  <img alt="progress-tracker" src="assets/light/progress-tracker.png">
</picture>

# Component — Progress Tracker

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook `components-progresstracker` (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Step indicator showing progress through a multi-step flow (form, onboarding, process). Available on Web, Android and iOS.

---

## Anatomy

- A — Step
- B — Step indicator (dot / circle)
- C — Step label (text)
- D — Connector (line between steps)

---

## Types & Variants

### Variants
- `Tinted` *(default)*
- `Outlined`

### Intents
- `Support` *(default)*
- `Neutral`
- `Success`

### Orientations
- `Horizontal`
- `Vertical`

---

## Sizes

| Size | Note |
|---|---|
| `small` | — |
| `medium` | — |
| `large` | *(default)* |

---

## States

Not documented in detail in ZH. Optional interaction depending on the usage context.

### Constraints
- Minimum: 3 steps
- Maximum: 6 steps

---

## Accessibility

Not explicitly documented in ZH.

---

## Usage

### When to use
- Multi-step form
- Onboarding or checkout flow
- Indicating where the user is in a long process

### When NOT to use
- 1- or 2-step process → too simple for a tracker
- More than 6 steps → consider a different representation

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | — |
| Android | ✅ | — |
| iOS | ✅ | `ProgressTracker/` |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 5265526 | ZH documentation | 2026-10-30 | HIGH |
