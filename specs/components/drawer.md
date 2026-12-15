---
component: drawer
status: zh-draft
zh_source: 5158906
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/900abd
platforms: [web]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/drawer.png">
  <img alt="drawer" src="assets/light/drawer.png">
</picture>

# Component — Drawer

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook `components-drawer` (priority 1 source). This spec consolidates the ZH content.
> ⚠️ ZH status: In progress

---

## Overview

Side (or top/bottom) panel that opens over the main content. Available on Web only (ZH category). Note: Android code is also present in ZH.

---

## Anatomy

- A — Trigger (triggering element)
- B — Content (Header + Body + Footer)
- C — Overlay (semi-transparent background)
- D — Navigation scroll bar

---

## Types & Variants

### Placements
- `Top` / `Right` / `Bottom` / `Left`

### Padding variants
- With padding / Without padding

---

## Sizes

| Size | Width/Height |
|---|---|
| `sm` | 480px |
| `md` | 672px (default) |
| `lg` | 864px |
| `full-screen` | Full screen |
| `fluid` | Adaptive |

---

## States

Not documented in ZH.

---

## Accessibility

- WAI-ARIA Drawer role
- `Drawer.Title` required
- Focus trapped inside the drawer
- `Esc` closes the drawer

### Animation
- Enter: 400ms ease-standard
- Exit: 200ms ease-standard

---

## Usage

### When to use
- Display secondary content without leaving the main page
- Side navigation, secondary forms, filters

### When NOT to use
- Main page content → use a dedicated page
- Short alerts or confirmations → use Modal or Toast

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | Storybook `components-drawer`; In progress |
| Android | ⚠️ | Code present in ZH but categorized Web only |
| iOS | ❌ | Not documented |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 5158906 | ZH documentation | 2026-10-30 | HIGH |
