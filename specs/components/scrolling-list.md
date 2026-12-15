---
component: scrolling-list
status: zh-draft
zh_source: 7032684
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/215cff
platforms: [web]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/scrolling-list.png">
  <img alt="scrolling-list" src="assets/light/scrolling-list.png">
</picture>

# Component — Scrolling List

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook `components-scrollinglist` (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Horizontal scrolling container displaying similar items in a list, allowing free and continuous scrolling. **Web only.** Android and iOS not available.

> **Carousel vs Scrolling List:**
> - `Carousel`: stops on a full item/page; discrete navigation; 1–5 slides per page
> - `Scrolling List`: free and continuous scrolling; items can be partially visible; no "page" system

---

## Anatomy

- A — **Navigation arrow** (Icon Buttons, optional)
- B — **Slides** (list items)

---

## Types & Variants

### Without navigation
- Scrolling by swipe only (arrows hidden)
- ⚠️ For accessibility: recommended to display arrows on hover/tap for users who cannot swipe

### With gradient
- Optional gradient mask on the edges to indicate there is more content

### Arrow behavior
| Position | Left arrow | Right arrow |
|---|---|---|
| Start of list | Hidden | Visible |
| Middle of list | Visible | Visible |
| End of list | Visible | Hidden |

---

## Sizes

| Element | Size |
|---|---|
| Scrolling list width | Flexible, customizable |
| Scrolling list height | Adapts to the tallest slide |
| IconButton (navigation) | `Medium` *(default)*; `Small` possible on web/reduced space |

### Spacing
- Between slides: 16px *(default, customizable)*
- Arrow position: 16px from the edge *(default, customizable)*

---

## States

Not specifically documented in ZH. Arrow behavior (hide/show) depends on the scroll position.

---

## Accessibility

- Focus on the container → a "Skip the list" button appears
- `Tab`: moves from slide to slide (or from interactive element to interactive element within each slide)
- `Left Arrow`: previous slide
- `Right Arrow`: next slide
- `Enter` / `Space`: activate the selected element

---

## Usage

### When to use
- Large number of similar items
- Limited vertical space
- Quick navigation and scanning
- Suited to mobile scroll interactions

### When NOT to use
- Critical content that must remain visible
- Side-by-side comparison
- Very long lists without search or filters
- Heavy content that may affect performance

### Constraint
- Recommended maximum: 10 pages/slides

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

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 7032684 | ZH documentation | 2026-10-30 | HIGH |
