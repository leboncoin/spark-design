---
component: dots-indicator
status: zh-draft
zh_source: 5861706
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/481e53
platforms: [web]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/dots-indicator.png">
  <img alt="dots-indicator" src="assets/light/dots-indicator.png">
</picture>

# Component — Dots Indicator

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ iOS/Android out of scope according to ZH. This spec consolidates the ZH content.

---

## Overview

Series of dots indicating the current position in a sequence (carousel, onboarding, slideshow). **Web only** — iOS and Android out of scope in the ZH documentation.

---

## Anatomy

- A — Inactive dot
- B — Active dot (wider)

---

## Types & Variants

### Intents
- `basic`
- `support`

---

## Sizes

| Size | Note |
|---|---|
| `small` | No tap interaction |
| `medium` | No tap interaction |
| `large` | Tap interaction available |

---

## States

- Active dot: width ×4 compared to the inactive dot
- Animation: `ease-in-out 250ms` on the active transition

---

## Accessibility

Not explicitly documented in ZH.

---

## Usage

### When to use
- Indicate the position in a carousel or slideshow
- Number of dots: 2 to 7

### When NOT to use
- More than 7 items → consider another navigation
- Android or iOS → not supported according to ZH

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | — |
| Android | ❌ | Out of scope according to ZH |
| iOS | ❌ | Out of scope according to ZH |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 5861706 | ZH documentation | 2026-10-30 | HIGH |
