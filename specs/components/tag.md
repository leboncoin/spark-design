---
component: tag
status: zh-draft
zh_source: 4329992
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/295e88
platforms: [web, android, ios]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/tag.png">
  <img alt="tag" src="assets/light/tag.png">
</picture>

# Component — Tag

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook `components-tag` (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Small informative label categorizing or identifying content. Non-interactive. Available on Web, Android and iOS.

---

## Anatomy

- A — Container
- B — Icon (optional, 16px)
- C — Text label

---

## Types & Variants

### Variants
- `Filled` — solid background, colored intent; use when the tag must clearly stand out
- `Outlined` — more subtle, less visual weight
- `Tinted` — intermediate between Filled and Outlined

### Intents
`Support` *(default)* · `Main` · `Ai` · `Accent` · `Success` · `Alert` · `Error` · `Info` · `Neutral` · `Surface`

### Functional typologies (Leboncoin)
| Typology | Recommended intent | Visual priority |
|---|---|---|
| 🤝 Trust (quality, reassurance) | `Main` Tinted | High |
| ✨ Service / Bonus | `Support` Tinted | Medium to high |
| ✅ Status (state, availability) | `Success`/`Alert`/`Error`/`Neutral` Tinted | Medium |
| 💸 Business (premium, pro, ad) | `Accent` Filled/Tinted · `Neutral` Outlined | Medium to high |
| 🔍 Characteristics | `Info` Tinted · `Neutral` Tinted | Low |
| 📌 Context | `Info` Tinted | Low to medium |

> ⚠️ `Ai` intent: **reserved for AI-generated content** — do not use for anything else.
> `Surface` intent: **reserved for use on images** — do not use on colored backgrounds.

---

## Sizes

| Size | Height |
|---|---|
| `Medium` | 20px |
| `Large` | 24px |

---

## States

Non-interactive component — no hover/focus/pressed states.

---

## Accessibility

- Non-interactive → must not receive focus
- If the visible text is sufficient, it serves as the accessible name — do not add a different `aria-label` without reason
- Text must remain understandable in context (avoid an isolated "Info" tag without context)
- Sufficient text/background contrast (4.5:1)
- 200% zoom: no content loss or blocking truncation

---

## Usage

### When to use
- The information is short (1–2 words)
- The information is secondary but useful
- The user must quickly identify an attribute
- The component does not need to be clickable

### When NOT to use
- Trigger an action → use `Button`
- Selectable filter → use `Chip`
- Navigation link → use `TextLink`
- Long text
- Convey critical information through color alone

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | Max width 240px (customizable) |
| Android | ✅ | `spark-android/.../tags/` |
| iOS | ✅ | — |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 4329992 | ZH documentation | 2026-10-30 | HIGH |
