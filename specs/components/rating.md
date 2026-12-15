---
component: rating
status: zh-draft
zh_source: 4382419
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/63e136
platforms: [web, android, ios]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/rating.png">
  <img alt="rating" src="assets/light/rating.png">
</picture>

# Component — Rating

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook `components-rating` (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Star rating component. Exists in two modes: **Rating Display** (read-only) and **Rating Input** (interactive entry). Available on Web, Android and iOS.

---

## Anatomy

### Rating Display
- A — Container
- B — Star icon(s)
- C — Value (optional)
- D — Count / Additional text (optional)

### Rating Input
- A — Rating group (5 stars)
- B — 5 star icons

---

## Types & Variants

### Rating Display
- `5 stars display`: values rounded to the nearest 0.5
- `1 star display`: displays one star + numeric value

### Rating Input
- `5-star input` (always 5 stars)

---

## Sizes

### Rating Display
| Size | Value typography |
|---|---|
| Small | Caption Highlight |
| Medium (default) | Body2 Highlight |
| Large | Display 3 |

### Rating Input
| Size | Height |
|---|---|
| LG (only) | 40px |

### Spacing Input
- Between stars: 8px (md)

---

## States

### Rating Display
- No interactive state

### Rating Input
- Enabled
- Selected
- Hovered
- Disabled
- Selected disabled
- Focus visible

---

## Accessibility

### Rating Display
- Announced as static info (e.g. "Rating: 4.5 out of 5, based on 120 reviews")
- Not focusable; not keyboard interactive

### Rating Input
- Each star is focusable
- Role: Radio group

### Keyboard navigation (Input)
- `Tab`: focus on the component
- `←/→`: decrease/increase
- `Home/End`: min/max value
- `Enter/Space`: confirm the selection

### Animation (Input)
- Scale: 1 → 1.5 → 1
- Duration: 0.2s EaseInOut
- Only on the selected star
- Disabled with `prefers-reduced-motion`

### Haptic (mobile, Input)
- One haptic feedback per selection (not on hover, not on focus)

---

## Usage

### When to use
- **Display**: show a reputation, compare items, quick visual scanning
- **Input**: collect post-transaction feedback, rate an experience

### When NOT to use
- **Display** to collect feedback → use Rating Input
- **Input** to display an existing rating → use Rating Display

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | Storybook `components-rating` |
| Android | ✅ | `spark-android/components/rating/` |
| iOS | ✅ | Available (sources not detailed in ZH) |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 4382419 | ZH documentation | 2026-10-30 | HIGH |
