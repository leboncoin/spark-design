---
component: skeleton
status: zh-draft
zh_source: 4382425
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/43dea8
platforms: [web, android]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/skeleton.png">
  <img alt="skeleton" src="assets/light/skeleton.png">
</picture>

# Component — Skeleton

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook `components-skeleton` (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Visual placeholder simulating the structure of content being loaded. Passive, non-interactive. Available on **Web and Android** — iOS not available.

---

## Anatomy

- A — **Line**: simulates text or titles
- B — **Circle**: simulates avatars or circular images
- C — **Rectangle**: simulates images, videos or cards

---

## Types & Variants

### Shape types
- `Line` — width 50–80% for titles, 90–100% for paragraphs; default height 16px; border-radius 16px to rounded-full
- `Circle` — rounded-full; match the actual size of the expected avatar
- `Rectangle` — border-radius 4px to 24px; match the actual size of the expected image

---

## Sizes

Fully customizable — adapt to the dimensions of the expected actual content.

### Spacing
- Between text lines: 8px to 16px
- Between text and image: 16px to 24px
- Container padding: follow the grid of the actual content (16px or 24px)

---

## States

Passive — no interactive state.

### Animations
| Phase | Animation | Duration | Timing |
|---|---|---|---|
| Static | None | 0ms | — |
| Shimmer (loading) | Left→right gradient | 2s looping | `ease-standard` |
| Loaded (fade-in) | Fade in | 500ms | `ease-decelerate` |

### Color
- Background: `Neutral Dim4` (#4F6076 at 16% opacity)
- Shimmer: semi-transparent white gradient (30% opacity) in the center

---

## Accessibility

- Exclude from tabindex — must not receive keyboard focus
- Hide from screen readers (Android: `contentDescription = null`)
- Add `aria-label` on the container to announce the loading state (web)
- If loading fails, replace with an accessible error message

---

## Usage

### When to use
- Several content items load in parallel
- When a spinner alone is not visible enough
- Avatars, cards, tables, lists, charts

### When NOT to use
- Content that appears instantly
- Inline actions or immediate feedback → use `Spinner`
- Background loading → use `Spinner`
- If a `Spinner` is already used as the main indicator

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | Shimmer + fade-in available |
| Android | ✅ | Pulse animation + fade-in |
| iOS | ❌ | Not available |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 4382425 | ZH documentation | 2026-10-30 | HIGH |
