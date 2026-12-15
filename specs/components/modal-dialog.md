---
component: modal-dialog
status: zh-draft
zh_source: 4382415
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/2427e1
platforms: [web, android, ios]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/modal-dialog.png">
  <img alt="modal-dialog" src="assets/light/modal-dialog.png">
</picture>

# Component — Modal / Dialog

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook `components-dialog` (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Modal window displayed over the main content to draw attention to a task or information. Available on Web, Android and iOS.

---

## Anatomy

- A — Trigger (triggering element)
- B — Overlay (semi-transparent background)
- C — Header (Title + Close button)
- D — Content area
- E — Footer
- F — Scroll bar

**Android divergence:** the close button is positioned on the LEFT (vs right on web/iOS).

---

## Types & Variants

- Change the title position
- Hide the header or footer
- Change the padding
- `withFade` blur — **web only**

---

## Sizes

| Size | Width |
|---|---|
| `sm` | 480px |
| `md` | 672px (default) |
| `lg` | 864px |
| `fullscreen` | Full screen |

---

## States

Not documented in ZH.

---

## Accessibility

- WAI-ARIA Dialog pattern

### Colors
- Base/Overlay: overlay background
- Surface: modal background
- Neutral: close button
- On surface: text
- Drop-shadow-md

### Shapes
- Web: border-radius lg (16px)
- Android: no border-radius by default

---

## Usage

### When to use
- Intentional interruption for confirmation, short form, critical alert
- Flows requiring a decision or action from the user

### When NOT to use
- Long content or complex navigation → Drawer
- Non-blocking notifications → Toast/Snackbar

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | Storybook `components-dialog`; withFade blur available |
| Android | ✅ | Close button on the left; no border-radius by default |
| iOS | ✅ | Close button on the right |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 4382415 | ZH documentation | 2026-10-30 | HIGH |
