---
component: switch
status: zh-draft
zh_source: 4336973
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/58a2c6
platforms: [web, android, ios]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/switch.png">
  <img alt="switch" src="assets/light/switch.png">
</picture>

# Component — Switch / Toggle

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook `components-switch` (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Interactive component to enable/disable a state (on/off). Called "Switch" on web/Android, "Toggle" on iOS. Available on Web, Android and iOS.

---

## Anatomy

- A — Switch input (on/off visual indicator)
- B — Switch label (text, required, always on the right)
- C — Helper message (optional)
- D — Feedback message (optional, error state)

---

## Types & Variants

- `With icons` (default) — customizable ✔/✘ icons
- `Without icons`
- `Helper message`
- `Selection card` — Horizontal + Vertical (see dedicated section below)

### ⚠️ iOS: icons are used for accessibility only (not decorative)

---

## Selection Card

Visual variant of the Switch. Presents a setting that can be enabled/disabled as a card — the Switch enables or disables an **independent** setting.

### Types

| Type | Description |
|---|---|
| Horizontal | Switch + content aligned horizontally |
| Vertical | Switch centered at the top, content below |

### Card content

| Variant | Content |
|---|---|
| Default | Title (required) + Description (optional) |
| Slot | Custom content (image, logo, free text) |

### Customizable addons
- Text, logo or image slot — positioned in the content area

### Rules

1. By default, the switch is displayed to indicate the interaction type to the user.
2. Displaying it is optional. If hidden → use a helper text to indicate the on/off behavior.
3. Reuse the existing outline, intent (color) and disabled tokens — do not override.
4. Use Spark typography tokens. Custom text: minimum 14px.
5. Short labels, concise descriptions, consistent card sizes within a group.

### Behavior
- **Switch**: each setting is enabled/disabled independently of the others.

> Source: [Figma Component Specs — node 69978:12749](https://www.figma.com/design/0QchRdipAVuvVoDfTjLrgQ/Spark-Component-Specs?node-id=69978-12749&m=dev)

---

## Sizes

| Size | Platforms |
|---|---|
| Small | Web only |
| Medium (default) | Web, Android, iOS |

---

## States

- On enabled
- On disabled
- Off enabled
- Off disabled
- Hover / Focused

---

## Accessibility

- `role="switch"`
- `aria-checked="true"` / `"false"`
- Visible and required label (always on the right)
- New value applied immediately (without confirmation)
- Min touch target: 44×44px

### Keyboard navigation
- `Tab`: focus on the switch
- `Shift+Tab`: previous element
- `Space`: toggle on/off
- `Enter`: toggle on/off

### Animation
- Web + iOS: 200ms
- Android: 100ms

### Color
- `Support` intent only (all platforms)

---

## Usage

### When to use
- Simple enable/disable (notifications, dark mode, Wi-Fi)
- Visible or global settings applicable to the app

### When NOT to use
- Multi-step actions or actions requiring confirmation → use Buttons + Dialog
- More than two options → use Radio buttons or Dropdowns
- Irreversible or complex actions → use clear actions with confirmation
- Do not mix Switch with Checkbox or Radio in the same list

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | Storybook `components-switch`; Small available |
| Android | ✅ | `spark-android/components/toggles/`; Medium only |
| iOS | ✅ | `spark-ios/components/Switch/`; Medium only; icons for a11y |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 4336973 | ZH documentation | 2026-10-30 | HIGH |
| [Figma Component Specs — node 69978:12749](https://www.figma.com/design/0QchRdipAVuvVoDfTjLrgQ/Spark-Component-Specs?node-id=69978-12749&m=dev) | Selection Card specs | 2026-11-10 | HIGH |
