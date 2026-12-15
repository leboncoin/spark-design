---
component: radio-button
status: zh-draft
zh_source: 4284021
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/98058f
platforms: [web, android, ios]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/radio-button.png">
  <img alt="radio-button" src="assets/light/radio-button.png">
</picture>

# Component — Radio Button

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook `components-radiogroup` (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Radio button allowing the selection of a single option within a mutually exclusive group. Available on Web, Android and iOS.

---

## Anatomy

- A — Group label (optional)
- B — Radio button input (circle, 24px, single selection within the group)
- C — Radio button label (associated text)

---

## Types & Variants

- `Standard` — with or without helper text
- `With icons` — with logo/colored dot
- `Select Control Card` — Horizontal + Vertical (see dedicated section below)

### Color
- `Support` intent only

---

## Selection Card (Select Control Card)

Visual variant of the Radio Button. Presents a group of choices as selectable cards — **single** selection (only one choice at a time within the group).

### Types

| Type | Description |
|---|---|
| Horizontal | Radio button + content aligned horizontally |
| Vertical | Radio button centered at the top, content below |

### Card content

| Variant | Content |
|---|---|
| Default | Title (required) + Description (optional) |
| Slot | Custom content (image, logo, free text) |

### Customizable addons
- Text, logo or image slot — positioned in the content area

### Rules

1. By default, the radio button is displayed to indicate the selection type to the user.
2. Displaying it is optional. If hidden → use a helper text to indicate that only one selection is possible.
3. Reuse the existing outline, intent (color) and disabled tokens — do not override.
4. Use Spark typography tokens. Custom text: minimum 14px.
5. Short labels, concise descriptions, consistent card sizes within a group.

### Behavior
- **Radio**: only one option selected at a time within the group.

> Source: [Figma Component Specs — node 71885:13222](https://www.figma.com/design/0QchRdipAVuvVoDfTjLrgQ/Spark-Component-Specs?node-id=71885-13222&m=dev) · [ZH — Radio Button / Select Control Card](https://zeroheight.com/1186e1705/p/98058f-radio-button/b/31450b)

---

## Sizes

| Dimension | Value |
|---|---|
| Input radio | 24px (fixed) |

---

## States

- Enabled empty
- Selected
- Disabled
- Disabled selected
- Hovered / Pressed

---

## Accessibility

- WAI-ARIA Radio Group pattern
- Always one pre-selected option
- Visible label required (or accessible via aria-label/contentDescription/accessibilityLabel)

### Keyboard navigation
- `Tab`: focus on the checked option (or the first one if none)
- `Shift+Tab`: move focus backward
- `Space`: select the focused option
- `Arrow keys`: navigate between options

### Alignment
- Label always to the right of the input
- Groups: vertical (recommended) or horizontal
- Vertical: left or right alignment
- Horizontal: left alignment only
- ⚠️ Do not use horizontal on mobile

---

## Usage

### When to use
- Selecting a single option among 2 or more
- Forms, modals, filters, settings

### When NOT to use
- Multiple selections → use Checkbox
- On/off activation → use Switch
- Fewer than 2 options
- Limited space with collapsible options → use Select

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | Storybook `components-radiogroup` |
| Android | ✅ | `spark-android/components/toggles/`; `contentDescription` required |
| iOS | ✅ | `spark-ios/components/RadioButton/`; `accessibilityLabel` required |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 4284021 | ZH documentation | 2026-10-30 | HIGH |
| [Figma Component Specs — node 71885:13222](https://www.figma.com/design/0QchRdipAVuvVoDfTjLrgQ/Spark-Component-Specs?node-id=71885-13222&m=dev) | Selection Card specs | 2026-11-10 | HIGH |
