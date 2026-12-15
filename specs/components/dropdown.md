---
component: dropdown
status: zh-draft
zh_source: 4382423
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/323b83
platforms: [web, android, ios]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/dropdown.png">
  <img alt="dropdown" src="assets/light/dropdown.png">
</picture>

# Component — Dropdown

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook `components-dropdown` (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Interactive dropdown menu allowing the selection of one or more options in a collapsible list. Available on Web, Android and iOS. On iOS, implemented via Textfield + BottomSheet.

---

## Anatomy

Not documented in ZH.

---

## Types & Variants

- `Simple selected`
- `Group` — **web only**
- `Multiple selection`
- `Custom item`
- `Read only`

### Rule
⚠️ No interactive elements inside items (no checkboxes, radios or switches).

---

## Sizes

| Size | Height |
|---|---|
| Default | 44px |
| With label | 56px |

### Animation
- Disclosure icon rotation: 100ms

---

## States

Not documented in ZH.

---

## Accessibility

Not documented in ZH.

---

## Usage

### When to use
- Selection in a predefined list
- Alternative to Select when mobile platforms are included

### When NOT to use
- On iOS for advanced selections → the native behavior (Textfield + BottomSheet) applies automatically
- Complex interactions in items → use Combobox

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | Storybook `components-dropdown`; Group type available |
| Android | ✅ | `spark-android/components/menu/` |
| iOS | ✅ | Implemented via Textfield + BottomSheet (no native dropdown) |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 4382423 | ZH documentation | 2026-10-30 | HIGH |
