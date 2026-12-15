---
component: checkbox
status: zh-draft
zh_source: 4475400
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/76f5a8
platforms: [web, android, ios]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/checkbox.png">
  <img alt="checkbox" src="assets/light/checkbox.png">
</picture>

# Component — Checkbox

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook `components-checkbox` (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Checkbox allowing single or multiple selection. Supports the indeterminate state (tri-state). Available on Web, Android and iOS.

---

## Anatomy

- Checkbox input: 24×24px
- Label (associated text)
- Helper text (optional)
- Touch area extended by 8px on Android/iOS

---

## Types & Variants

- `Unselected`
- `Selected`
- `Indeterminate`
- `Icon checkbox` — variant with icon
- `Selection card` — Horizontal + Vertical (see dedicated section below)

### Layout rules
- Max 2 columns (max 4 for cards)
- Label links: web only

### Color
- `Support` intent only

---

## Selection Card

Visual variant of the Checkbox. Presents a group of choices as selectable cards — **multiple** selection (several independent options).

### Types

| Type | Description |
|---|---|
| Horizontal | Checkbox + content aligned horizontally |
| Vertical | Checkbox centered at the top, content below |

### Card content

| Variant | Content |
|---|---|
| Default | Title (required) + Description (optional) |
| Slot | Custom content (image, logo, free text) |

### Customizable addons
- Text, logo or image slot — positioned in the content area

### Rules

1. By default, the checkbox is displayed to indicate the selection type to the user.
2. Displaying it is optional. If hidden → use a helper text to indicate that multiple selections are possible.
3. Reuse the existing outline, intent (color) and disabled tokens — do not override.
4. Use Spark typography tokens. Custom text: minimum 14px.
5. Short labels, concise descriptions, consistent card sizes within a group.

### Behaviour
- **Checkbox**: several options can be selected simultaneously.

> Source: [Figma Component Specs — node 71890:16891](https://www.figma.com/design/0QchRdipAVuvVoDfTjLrgQ/Spark-Component-Specs?node-id=71890-16891&m=dev)

---

## Sizes

Not documented in ZH (input fixed at 24×24px).

---

## States

- Enabled
- Selected
- Indeterminate
- Hovered
- Focused
- Disabled

---

## Accessibility

- WAI-ARIA Checkbox pattern
- `aria-checked="true"` / `"false"` / `"mixed"` for the tri-state
- WAI-ARIA tri-state pattern

### Keyboard navigation
- `Tab`: focus
- `Space`: toggle

---

## Usage

### When to use
- Selecting several options in a list
- Preferences and settings

### When NOT to use
- Selecting a single option among several → use Radio Button
- Enabling/disabling a setting → use Switch

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | Storybook `components-checkbox`; label links available |
| Android | ✅ | `spark-android/components/toggles/`; touch area +8px |
| iOS | ✅ | `spark-ios/components/Checkbox/`; touch area +8px |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 4475400 | ZH documentation | 2026-10-30 | HIGH |
| [Figma Component Specs — node 71890:16891](https://www.figma.com/design/0QchRdipAVuvVoDfTjLrgQ/Spark-Component-Specs?node-id=71890-16891&m=dev) | Selection Card specs | 2026-11-10 | HIGH |
