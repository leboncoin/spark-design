---
component: chip
status: zh-draft
zh_source: 8915398
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/05c91a
platforms: [web, android, ios]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/chip.png">
  <img alt="chip" src="assets/light/chip.png">
</picture>

# Component — Chip

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook `components-chip` (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Compact interactive component allowing users to enter information, trigger actions, make selections or filter content. Available on Web, Android and iOS.

---

## Anatomy

- A — Container
- B — Leading icon or avatar (optional)
- C — Text label
- D — Trailing icon (optional, e.g. cross to remove)

---

## Types & Variants

### Variants
- `Outline` — border, transparent background
- `Dashed` — dashed border
- `Tinted` — tinted background

### Intents
`Support` · `Main` · `Surface` · `Neutral`

### Usages / Functional types
- `Assist` — suggests a contextual action
- `Filter` — filters content (selectable)
- `Input` — represents an entered value (removable)
- `Suggestion` — offers a quick suggestion

---

## Sizes

| Size | Height |
|---|---|
| `Medium` | 32px |
| `Large` | 44px |

---

## States

| State | Note |
|---|---|
| Enabled | Default state |
| Disabled | Reduces opacity |
| Selected | For Filter and Input |
| Hovered | Web desktop only |

### Animation
Transitions: `ease-out 150ms`

---

## Accessibility

- The selected state must be exposed to screen readers (`aria-selected` or `aria-pressed` depending on the type)
- Recommended minimum size: Large (44px) for mobile touch targets

---

## Usage

### When to use
- Filter a list of results
- Enter multiple values (tags, keywords)
- Suggest terms or quick actions

### When NOT to use
- Primary actions → use `Button`
- Non-interactive labels → use `Tag`

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | — |
| Android | ✅ | — |
| iOS | ✅ | — |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 8915398 | ZH documentation | 2026-10-30 | HIGH |
