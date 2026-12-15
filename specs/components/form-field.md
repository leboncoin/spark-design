---
component: form-field
status: zh-draft
zh_source: 4382414
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/423a01
platforms: [web, android, ios]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/form-field.png">
  <img alt="form-field" src="assets/light/form-field.png">
</picture>

# Component — Form Field

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook `components-formfield` (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Wrapper that encapsulates all Spark inputs by default. Provides label, description, helper text, state management and counter. Available on Web, Android and iOS.

---

## Anatomy

- A — Label
- B — Asterisk (required)
- C — Description
- D — Input slot
- E — HelpText
- F — Icon
- G — Counter

---

## Types & Variants

### Required field display
- Asterisk `*` (default)
- "(required)" written out in full (max 90 chars)

### 1 intent only

---

## Sizes

### Spacing
- Vertical: sm (4px)
- Horizontal label + asterisk: sm
- Horizontal helptext + counter: md

---

## States

- Enabled
- Disabled
- Error
- Success
- Alert

---

## Accessibility

### Colors
- `OnSurface`: label
- `OnSurfaceDim1`: helper text
- `Error`: error text + icon

---

## Usage

### When to use
- Encapsulate any Spark input (Input, Checkbox, Select, Slider, etc.)
- Provide label, description and validation states consistently

### When NOT to use
- Non-input elements (buttons, badges) → no FormField needed

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | Storybook `components-formfield` |
| Android | ⚠️ | NOT_SEARCHED in README |
| iOS | ✅ | `spark-ios/components/FormField/` |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 4382414 | ZH documentation | 2026-10-30 | HIGH |
