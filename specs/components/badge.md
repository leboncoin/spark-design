---
component: badge
status: zh-draft
zh_source: 4413489
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/8711ec
platforms: [web, android, ios]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/badge.png">
  <img alt="badge" src="assets/light/badge.png">
</picture>

# Component — Badge

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook `components-badge` (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Small numeric label or visual indicator, usually overlaid on another component (icon, avatar, button) to signal a counter or a state. Non-interactive. Available on Web, Android and iOS.

---

## Anatomy

- A — Container (badge)
- B — Numeric value (optional depending on variant)

---

## Types & Variants

### Variants
- Standard: displays a number
- `Countless`: 8px dot without number (pure visual indicator)
- Overflow: displays `99+` when the value exceeds 99

### Intents
`Main` · `Support` · `Accent` · `Basic` *(deprecated → use Support)* · `Success` · `Alert` · `Danger` *(default)* · `Info` · `Neutral` · `Surface`

---

## Sizes

| Size | Note |
|---|---|
| `sm` | Small size |
| `md` | Medium size |

---

## States

Non-interactive component — no hover/focus/pressed states.

---

## Accessibility

- Non-interactive → does not receive focus
- Numeric value must be announced by screen readers if meaningful
- Sufficient contrast between background and number

---

## Usage

### When to use
- Display a counter of notifications or unread messages
- Signal a state or an alert on another component

### When NOT to use
- Display long text → use `Tag`
- Trigger an action → use `Button`

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | 2px stroke by default |
| Android | ✅ | — |
| iOS | ✅ | — |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 4413489 | ZH documentation | 2026-10-30 | HIGH |
