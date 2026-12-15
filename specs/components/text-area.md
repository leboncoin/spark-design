---
component: text-area
status: zh-draft
zh_source: 4614516
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/365c2e
platforms: [web, android, ios]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/text-area.png">
  <img alt="text-area" src="assets/light/text-area.png">
</picture>

# Component — Text-Area / Text-View

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook `components-textarea` (priority 1 source). This spec consolidates the ZH content.
> ⚠️ ZH status: In progress — A11y sections incomplete

---

## Overview

Multiline text input field. Called "Text-area" on web, "Text-view" on Android/iOS. Available on Web, Android and iOS.

---

## Anatomy

### Android
- A — Label (optional)
- B — Mandatory marker (optional)
- C — Container
- D — Lead Icon (optional)
- E — Trailing Icon / Clear button (optional)
- F — Helper text (optional)
- G — Character counter (optional)

**Note:** no resize handle on Android (unlike web).

---

## Types & Variants

Not documented in ZH (page In progress).

---

## Sizes

Not documented in ZH.

---

## States

Not documented in ZH.

---

## Accessibility

⚠️ A11y sections marked "In progress" in ZH — not documented.

---

## Usage

### When to use
- Long text input over multiple lines
- Comments, descriptions, messages

### When NOT to use
- Short single-line text → use Input

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | Storybook `components-textarea`; resize handle available |
| Android | ✅ | `spark-android/components/textfields/`; no resize handle |
| iOS | ✅ | Not detailed in ZH (page In progress) |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 4614516 | ZH documentation | 2026-10-30 | MEDIUM (page In progress) |
