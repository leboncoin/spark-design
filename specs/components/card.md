---
component: card
status: zh-draft
zh_source: 4388374
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/51f428
platforms: [web, android, ios]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/card.png">
  <img alt="card" src="assets/light/card.png">
</picture>

# Component — Card

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook `components-card` (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Block grouping related information (text, image, button) about a single subject. Compact and scannable display. Can be static or interactive. Available on Web, Android and iOS.

---

## Anatomy

- A — **Banner (Card.Type)** — short category label (optional)
- B — Container
- C — Content placeholder (images, texts, buttons, etc.)

---

## Types & Variants

### Types
- `Outlined` — 1px border, white background, no banner
- `Outlined with banner` — 2px border, colored banner sharing the border's intent
- `Tinted` — background colored according to intent (with or without banner)

### Intents
`Surface` · `Main` · `Support` · `Accent` · `Neutral` · `Info` · `Error` · `Alert` · `Success` · `AI` *(noted in ZH)*

### Interaction modes
- **Static** — the card is a container, not actionable by itself; can contain interactive elements
- **Interactive** — the whole card is clickable; triggers navigation or an action
  - Web: use `LinkBox` for a fully clickable card without nested `<a>`
  - `LinkBox.Raised` on nested interactive elements to keep them clickable

---

## Sizes

- **Width**: adapts to the container (responsive) or fixed as needed
- **Height**: adapts to content
- **Padding**: `lg` (16px) by default on `Card.Content`; `0` via the `inset` prop

### Shapes
- `Rounded-lg` (16px) *(default)*
- `Rounded-Highlight` (ticket shape) — top-right/top-left/bottom-right corners = 16px, bottom-left = 0

### Borders
- Without banner: `border-width-sm` (1px)
- With banner: `border-width-md` (2px)

---

## States

| State | Note |
|---|---|
| Enabled | Default state |
| Hovered/Pressed | On interactive cards |
| Focused | Visible indicator on interactive elements |
| Disabled | Dim 3 opacity — ensure sufficient contrast |

---

## Accessibility

- Keyboard: `Tab` to focus interactive elements, `Shift+Tab` backwards, `Space`/`Enter` to confirm
- Card title = start of the accessible content (heading)
- Calls-to-action must be unique and distinct between cards
- Several cards in a list: use `<ul>` + `<li>` for the markup
- Decorative images: `alt=""`
- 200% zoom: card size adapts to content

---

## Usage

### When to use
- Group related information compactly
- Offer an entry point to more detailed content
- Display several sets of related information in the same region

### When NOT to use
- When the card brings no design or functional value
- For pure navigation → use a simpler list or menu
- When all elements look alike → cards are not needed

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | Pulse backdrop animation for loading states |
| Android | ✅ | `card/` |
| iOS | ✅ | `Card/` |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 4388374 | ZH documentation | 2026-10-30 | HIGH |
