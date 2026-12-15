---
component: image
status: zh-draft
zh_source: 5921407
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/096e9f
platforms: [android]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/image.png">
  <img alt="image" src="assets/light/image.png">
</picture>

# Component — Image

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ The ZH page marks Web and iOS as "Not available" in the platforms grid. Mainly an Android component.

---

## Overview

Image display component with fallback support (loading, empty, error). Supports raster and vector formats. Available mainly on **Android** according to ZH.

---

## Anatomy

- **A — Content Filled**: displayed image
- **B — Content Empty**: fallback icon
- **C — Container Empty**: colored background
- **D — Shape**: optional border-radius

---

## Types & Variants

### Web

| Type | Description |
|---|---|
| Default | Scales while maintaining the ratio; fills the available space |
| Fill height | Scales while maintaining the ratio; matches the height |
| Fill width | Scales while maintaining the ratio; matches the width |
| Fit | Uniform scale maintaining the ratio (default); scales up if smaller |
| Blur | Blurred image in the background (combined with Fit) |

### Android (in addition to web)

| Type | Description |
|---|---|
| None | No scaling — original size |
| Crop | Equivalent to web Default |
| Fill Bounds | Fills the container without respecting the ratio |
| Inside | Like Fit but without scaling up if the image is smaller |

---

## Sizes

- Aspect ratio: customizable; prefer the standard ratios **1:1**, **4:3**, **16:9**
- Fallback icons depending on container size:
  - SM 16px: width 24–63px, min-height 24px
  - MD 24px: width 64–115px, min-height 64px
  - LG 40px: width 116–327px, min-height 72px
  - XL 48px: width ≥ 328px, min-height 80px

---

## States

| State | Appearance |
|---|---|
| Filled | Image displayed |
| Loading | animate-pulse (diagonal gradient Background Variant → Neutral Container) |
| Empty | Neutral Container bg + Neutral Dim 2 icon |
| Error | Error Container bg + Error Dim 2 icon |
| Disabled | reduced opacity |
| Focused | visible focus ring (if interactive) |

---

## Accessibility

- Meaningful images: alt text required (concise, describing the content)
- Decorative images: hidden from assistive technologies
- Do not replicate in the alt text what is already in a caption
- Do not use alt text as an SEO substitute
- Keyboard: Tab focus if interactive, visible focus ring
- Screen reader: announces the alt text
- Zoom 200%: quality maintained, image navigable

---

## Usage

### When to use

- Clarify concepts or enrich the visual aspect
- Provide important information (maps, product photos)
- With alt text and in compliance with accessibility standards
- With optimized images (compression, correct size, responsive)

### When NOT to use

- Images without value — prefer text or icons
- Images without alt text
- Images not optimized for performance
- Heavy, slow-loading images

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ❌ | Marked "Not available" in ZH — no web Storybook |
| Android | ✅ | `spark-android/components/image/` |
| iOS | ❌ | Marked "Not available" in ZH |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 5921407 | ZH documentation | 2026-10-30 | HIGH |
