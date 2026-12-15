---
component: popover
status: zh-draft
zh_source: 4382417
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/88a08c
platforms: [web, android, ios]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/popover.png">
  <img alt="popover" src="assets/light/popover.png">
</picture>

# Component — Popover

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook `components-popover` (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Floating contextual bubble anchored to a trigger element. Available on Web, Android and iOS (WIP). iOS 26+: automatic Liquid Glass.

---

## Anatomy

Not documented in ZH (internal structure not detailed).

---

## Types & Variants

- `Standard`
- `Custom slot`
- `With Tip` — with an arrow pointing to the trigger
- `Without Tip`

**Android note:** the "No Tip" variant is handled automatically.

### Intents
- `Surface` (default)
- `Info`
- ⚠️ All other intents are **deprecated**

---

## Sizes

| Dimension | Value |
|---|---|
| Width | 100–320dp |
| Min height | 44dp |
| iOS | Not controllable |

---

## States

Not documented in ZH.

---

## Accessibility

Not documented in ZH.

### Spacing
- Padding: lg (16px) all sides
- Margin to trigger: md

### Alignment
- Android: auto (default)
- Explicit: Top / Bottom / Left / Right / Start / End

### Shape
- rounded-md (8px) — consistent across all platforms

---

## Usage

### When to use
- Display additional contextual content related to a specific element
- Rich tooltips, contextual secondary actions

### When NOT to use
- Primary content or navigation → use Drawer or Modal
- Notifications → use Toast/Snackbar

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | Storybook `components-popover` |
| Android | ✅ | No Tip handled automatically |
| iOS | ⚠️ | WIP; iOS 26+: automatic Liquid Glass |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 4382417 | ZH documentation | 2026-10-30 | HIGH |
