---
component: avatar
status: zh-draft
zh_source: 4382420
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/8342f3
platforms: [web, android, ios]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/avatar.png">
  <img alt="avatar" src="assets/light/avatar.png">
</picture>

# Component — Avatar

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Visual representation of a private or professional user. Humanizes and personalizes the platform experience. Available on Web, Android, iOS.

**Content fallback order:**
1. Image
2. Initial (first letter)
3. Icon

---

## Anatomy

- **A — Shape**: round or square container
- **B — Avatar content / Placeholder**: centered image, initial, or icon
- **C — Online indicator** (optional): Spark Badge, positioned at the bottom right
- **D — Addon action**: web = IconButton Small / apps = Icon with rounded-full background (available only ≥ 2XL / 96px)

---

## Types & Variants

| Type | Shape | Content |
|---|---|---|
| User default | Round (rounded-full) | First letter of the username |
| User image | Round (rounded-full) | Image |
| Company icon | Square (rounded-md 8px) | Icon |
| Company image | Square (rounded-md 8px) | Image |

**Round** = default for people.
**Square** = optional for professional/business cases with a clear product rule.

### Addon: Online indicator (optional)

- Use only if presence is useful, reliable, and understood by users
- Respects the Spark Badge size constraints (unavailable on XS)

### Addon: Edit / Add (≥ 2XL only)

- "Plus" icon to add a profile picture
- "Pen" icon to edit a profile picture
- ⚠️ Either the whole Avatar is interactive, or the overlay button carries the action — never both

---

## Sizes

| Size | Px | Spark Badge | Stroke | Icon size | Letter |
|---|---|---|---|---|---|
| 3XL | 128px | `md` 16px | 2px | 120px | 64px |
| 2XL | 96px | `md` 16px | 2px | 88px | Display 1 |
| XL | 64px | `md` 16px | 2px | 56px | Display 2 |
| LG | 56px | `md` 16px | 2px | 48px | Display 2 |
| MD | 40px | `sm` 8px | 1px | 32px | Display 3 |
| SM | 32px | `sm` 8px | 1px | 24px | Headline 2 |
| XS | 24px | ❌ | 1px | 16px | Body 2 Highlight |

---

## States

- Non-interactive: no interaction state
- Interactive: Default / Hover / Focused / Pressed

---

## Accessibility

- If the name is already visible next to the Avatar → decorative Avatar, do not announce twice
- Standalone Avatar: announce the identity (e.g. "John Doe")
- Interactive Avatar: announce the action
- Editable Avatar: "Edit profile picture"
- Online indicator: "{Name} — currently online"
- Use a **link** for navigation, a **button** for actions
- Non-interactive: not focusable
- Interactive: Tab (focus) + Enter/Space (activation)
- Android: comfortable touch area; do not expose decorative elements to TalkBack
- iOS: use accessible native views

---

## Usage

### When to use

- Represent an identity: user, seller, professional account, conversation

### When NOT to use

- Represent content: category, brand, editorial visual
- Use a dedicated image, thumbnail, logo, or icon instead

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | Storybook `components-avatar` |
| Android | ✅ | `spark-android/components/image/` |
| iOS | ✅ | `spark-ios/components/Avatar/` |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 4382420 | ZH documentation | 2026-10-30 | HIGH |
