---
component: icon
status: zh-draft
zh_source: 4487245
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/11373f
platforms: [web, android]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/icon.png">
  <img alt="icon" src="assets/light/icon.png">
</picture>

# Component — Icon

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ ZH status: In progress. Full web specs: Storybook (priority 1 source).

---

## Overview

Wrapper for the icons available in the Spark foundations (LBC Iconography library). Handles the color, size, and accessibility of each SVG icon.

---

## Anatomy

- **A — Icon**: the wrapped SVG icon, from the Spark Foundations library

---

## Types & Variants

Not applicable — the Icon component is a wrapper; the variants are the icons themselves (Spark Iconography catalog).

---

## Sizes

| Size | Value | Note |
|---|---|---|
| Current | 1em | Size of the associated text (web default) |
| SM | 16px | — |
| MD | 24px | Android default |
| LG | 32px | — |
| XL | 40px | — |

---

## States

Not applicable — the icon itself has no state. States are carried by the parent component (Button, IconButton, etc.).

---

## Accessibility

- Use the `label` prop so that screen readers announce the icon correctly
- Without a label, the icon is decorative (hidden from AT)
- The same icon can mean "close" or "delete" depending on context: the component allows giving an explicit meaning via `label`
- No visual difference between an icon with or without a label

---

## Usage

### When to use

- Accompany text to reinforce meaning
- In an interactive component (Button, IconButton) with an accessible label

### When NOT to use

- As the only interactive element without an accessible label
- For icons not present in the Spark Iconography library

### Custom colors

- If a color outside the 9 intents is needed (`on-surface-inverted` for example) → wrap the icon in a parent with that color; the icon inherits via `currentColor` (web only)

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | Storybook `components-icon`; color = `current` by default |
| Android | ✅ | Default size MD 24px; `spark-android/components/icons/` |
| iOS | ⚠️ | Not documented in ZH as a supported platform |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 4487245 | ZH documentation (In progress) | 2026-10-30 | MEDIUM |
