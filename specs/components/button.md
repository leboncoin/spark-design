---
component: button
status: zh-draft
zh_source: 4111827
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/34b742
platforms: [web, android, ios]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/button.png">
  <img alt="button" src="assets/light/button.png">
</picture>

# Component — Button

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook `components-button` (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Clickable button used to trigger an action. Available on Web, Android and iOS. Supports a text label, leading/trailing icons, and a loading state (except iOS).

---

## Anatomy

- A — Container (background + border-radius)
- B — Leading icon (optional)
- C — Text label
- D — Trailing icon (optional)
- E — Loading indicator (spinner, web + Android only)

---

## Types & Variants

### Appearances
- `Filled` — solid background, colored intent
- `Outlined` — border, transparent background
- `Tinted` — tinted background, less contrasted than Filled
- `Ghost` — no background or border
- `Contrast` — for use on colored backgrounds

### Intents
`Main` · `Support` · `Surface` · `Basic` · `Info` · `Success` · `Alert` · `Danger` · `Neutral` · `Accent`

### Shapes
- `Rounded` — rounded corners (default)
- `Square` — square corners
- `Pill` — pill shape (maximum corners)

---

## Sizes

| Size | Height | Note |
|---|---|---|
| `sm` | 32px | Web only |
| `md` | 44px | Default, all platforms |
| `lg` | 56px | All platforms |

---

## States

| State | Web | Android | iOS |
|---|---|---|---|
| Default | ✅ | ✅ | ✅ |
| Disabled | ✅ | ✅ | ✅ |
| Hovered | ✅ | — | — |
| Focused | ✅ | ✅ | ✅ |
| Loading | ✅ | ✅ | ❌ (not available) |

---

## Accessibility

- Keyboard: `Space` and `Enter` to activate
- `aria-label` recommended for icon-only usage
- `disabled` state exposed to screen readers

---

## Usage

### When to use
- Trigger a primary or secondary action
- Confirm, submit, navigate to a page

### When NOT to use
- Pure navigation → use `TextLink`
- Display a state or a label → use `Tag` or `Badge`

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | `sm` available on web only; Loading available |
| Android | ✅ | Loading available; `spark-android/.../buttons/` |
| iOS | ✅ | Loading not available |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 4111827 | ZH documentation | 2026-10-30 | HIGH |
