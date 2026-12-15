---
component: carousel
status: zh-draft
zh_source: 6797486
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/96fc6b
platforms: [web]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/carousel.png">
  <img alt="carousel" src="assets/light/carousel.png">
</picture>

# Component — Carousel

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook `components-carousel` (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Horizontal scrolling container displaying similar items one or several units at a time, with navigation through arrows, dots or swipe. **Web only.** Android and iOS not available.

> **Carousel vs Scrolling List:**
> - `Carousel` (web): stops on a full item/page; discrete navigation
> - `Scrolling List` (web): free and continuous scrolling, items can be partially visible

---

## Anatomy

- A — **Previous / Next controls** (left/right arrow Icon Buttons)
- B — Carousel container
- C — **Page** (1 to 5 slides per page)
- D — **Dot indicators** (optional)

---

## Types & Variants

### Dots indicators
- Maximum 5 dots displayed (dynamic scrolling if more items)
  - At the start: first items displayed
  - In the middle: dots scroll dynamically
  - At the end: last items displayed

### Shadow overlay (image carousels)
- Linear gradient `Surface-Inverse` 0% → Dim3 40%
- Height: 34px
- Can be hidden if contrast is already sufficient

### Navigation colors
| Element | Intent |
|---|---|
| Arrows | Surface Filled + Drop-shadow md |
| Active dots | Support (light background) / Surface (on dark image) |
| Inactive dots | Support Dim / Surface Dim2 |

---

## Sizes

| Element | Width | Height |
|---|---|---|
| Carousel | Fills the parent or fixed | Adapts to the tallest slide |
| Pages | Fills the carousel width | Adapts to the tallest slide |
| Slides | Fills the width (with 16px spacing between slides) | Adapts to the tallest slide |

---

## States

- Arrows: hidden at the ends (left arrow hidden at the start, right hidden at the end)
- Slides per page: 1 to 5 *(default: 1)*

---

## Accessibility

### Keyboard
- `Right Arrow`: next slide/page
- `Left Arrow`: previous slide/page
- `Tab` / `Shift+Tab`: interactive elements in the carousel then the controls
- `Enter` / `Space`: activate the selected element

### Screen reader
- Each dot: announced "page X of Y"
- Navigation buttons: customizable text via aria-label
- Slides: provide alternative text

---

## Usage

### When to use
- Present visual content (images, products, categories)
- Limited space, quick navigation
- Display 1 to 5 items per view

### When NOT to use
- Critical or essential content
- Overly complex interactions
- Heavy performance

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | — |
| Android | ❌ | Not available |
| iOS | ❌ | Not available |

---

## Animation

| Phase | Duration | Timing |
|---|---|---|
| Start | 500ms | `ease-accelerate (0.3, 0, 0.8, 0.15)` |
| Stop | 500ms | `ease-decelerate (0.05, 0.7, 0.1, 1)` |
| Constant speed | — | `ease-linear (0, 0, 1, 1)` |

> Animation can be set to `instant` for accessibility (`prefers-reduced-motion`).

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 6797486 | ZH documentation | 2026-10-30 | HIGH |
