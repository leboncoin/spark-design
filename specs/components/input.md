---
component: input
status: zh-draft
zh_source: 4552322
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/773c60
platforms: [web, android, ios]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/input.png">
  <img alt="input" src="assets/light/input.png">
</picture>

# Component — Input / Text-field

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook `components-input` (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Single-line text input field. Called "Input" on web and "Text-field" on Android/iOS. Available on Web, Android and iOS.

---

## Anatomy

Not documented in ZH (structure via FormField wrapper).

---

## Types & Variants

- Default single-line
- Multiline
- With addons
- Counter

### No intent variant — states only

---

## Sizes

| Dimension | Value |
|---|---|
| Height | 44px (fixed, all platforms) |
| Horizontal padding | 16px |
| Vertical padding | 12px |

---

## States

- Default
- Focused
- Disabled
- Error
- Alert
- Success
- Read-only

---

## Accessibility

- `aria-invalid`: handled automatically via FormField
- `aria-required`: handled automatically via FormField
- `aria-describedby`: handled automatically via FormField

### Animation
- Android: label floats up in 150ms ease on focus

### Shapes
- Web: token `rounded-input`
- Android: `shapes.full` (pill)
- iOS: theme radius

---

## Usage

### When to use
- Short text entry (name, email, search, etc.)
- Standard forms

### When NOT to use
- Long multi-line text → use Text-Area
- Numeric value with incrementation → use Stepper

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | Storybook `components-input`; shape token `rounded-input` |
| Android | ✅ | `spark-android/components/textfields/`; label animation 150ms; shape `shapes.full` |
| iOS | ✅ | `spark-ios/components/TextInput/`; shape via theme radius |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 4552322 | ZH documentation | 2026-10-30 | HIGH |
