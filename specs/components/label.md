---
component: label
status: zh-draft
zh_source: 5043608
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/59f539
platforms: [web]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/label.png">
  <img alt="label" src="assets/light/label.png">
</picture>

# Component — Label (web only)

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook `components-label` (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Label associated with a form field. **Web only.** Clicking the label focuses the associated field. Improves SEO and accessibility.

---

## Anatomy

- A — Label text
- B — Required field indicator (optional) — asterisk by default, Caption style, color `On Surface Dim 3`

---

## Types & Variants

### Required field display
The way the "required field" indication is displayed can be customized by the tenant. Rendered in `Caption`, color `On Surface Dim 3`.

---

## Sizes

- Typography: `Body 1` by default
- Inherits the color of the parent context

---

## States

- **Click**: focuses the associated field

---

## Accessibility

- Based on the native HTML `<label>` element
- Applies automatically to native controls (`input`, `button`) via wrapping or the `htmlFor` attribute
- For custom controls: make sure to use native elements (`button`, `input`) as a base

---

## Usage

### When to use
- Any form field: checkbox, radio button, input text
- Improves the clickable area and accessibility

### When NOT to use
- Android / iOS → not available (labels handled natively)

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | — |
| Android | ❌ | N/A — web-only component |
| iOS | ❌ | N/A — web-only component |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 5043608 | ZH documentation | 2026-10-30 | HIGH |
