---
component: tab
status: zh-draft
zh_source: 4367069
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/7461a4
platforms: [web, android, ios]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/tab.png">
  <img alt="tab" src="assets/light/tab.png">
</picture>

# Component — Tab

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Groups related content and allows navigating between views without leaving the page. Always at least 2 items, 1 active at a time. Usable full-page or inside components (modals, cards, side panels). Available on Web, Android, iOS.

---

## Anatomy

| Line tabs | Icon-only tabs |
|---|---|
| **A — Label** | **C — Icon** |
| **B — Indicator** (active bar) | **D — Indicator** (active bar) |

---

## Types & Variants

| Type | Description |
|---|---|
| Default | Text label only |
| With icon | Label + icon (icon always on the left) |
| With badge | Label + Badge (notifications) |
| Icon only | Icon alone; icon size SM 16px; for small screens only |
| With IconButton | Label + action via IconButton (web only) |
| Navigation arrows | Left/right arrows for scrollable tabs (web only) |

---

## Sizes

| Size | Note |
|---|---|
| XS | Smallest |
| SM | — |
| MD | **Default** |

---

## States

| State | Description |
|---|---|
| Enabled | Label `OnSurface`, border `Outline` |
| Disabled | Reduced opacity |
| Hover | Highlight on hover |
| Focused | Visible focus ring |
| Selected | Indicator + `Support` color |

---

## Accessibility

- Tab: focus on the active trigger; when a trigger is focused, focus on the active content
- ArrowDown/ArrowRight: next trigger (depending on orientation)
- ArrowUp/ArrowLeft: previous trigger
- Home/End: first/last trigger
- Indicate the selected tab (aria-selected)
- Link each tab to its content (aria-controls)
- Explicit labels: 1–2 words
- 200% zoom: no horizontal scrolling, content reflows, interactive areas large enough

---

## Usage

### When to use

- Organize related content at the same hierarchical level
- Allow quickly switching between views
- 2 to 5 tabs maximum
- Short and clear labels

### When NOT to use

- Navigation between unrelated pages
- Content too long or unbalanced
- Too many tabs or labels too long
- Step-by-step process → Progress tracker
- When sections require complex statuses or notifications

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | Storybook `components-tabs`; navigation arrows available |
| Android | ✅ | `spark-android/components/tab/`; scrollable by swipe, no loop |
| iOS | ✅ | Not documented in ZH — to be verified |

### Platform differences

- **Web**: scrollable with left/right arrows (optional loop); vertical without arrows
- **Apps**: scrollable by horizontal swipe; never loops; no arrows
- **Width**: adapts to content or full-width
- **Alignment**: left by default; bottom border = container width on web / screen width on apps

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 4367069 | ZH documentation | 2026-10-30 | HIGH |
