---
component: bottom-sheet
status: zh-draft
zh_source: 4382463
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/67d41e
platforms: [android, ios]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/bottom-sheet.png">
  <img alt="bottom-sheet" src="assets/light/bottom-sheet.png">
</picture>

# Component — Bottom Sheet

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Apps only — not available on web.

---

## Overview

Surface that slides up from the bottom of the screen to present additional content or options. Covers the current page with a semi-transparent overlay. Designed for **short interactions** only. **Android + iOS only.**

---

## Anatomy

- **A — Handle** (optional): rounded bar at the top; 32×4dp, 8dp top padding; enables drag-to-dismiss
- **B — Container**: body of the sheet; Surface background, rounded top corners
- **C — Scrim**: semi-transparent overlay behind the sheet (Modal variant only)
- **D — Content area**: scrollable area inside

---

## Types & Variants

| Type | Description |
|---|---|
| Modal (default) | Slides up and covers the screen; background blocked until dismissed |
| Persistent / Scaffold | Stays at the bottom; the user can interact with the main content; no scrim; **Android only** via BottomSheetScaffold |
| Without handle | Like Modal but without drag handle; 16dp top padding instead of 24dp |

---

## Sizes

- **Width**: full screen width
- **Height**: variable; adapts to content; max = full screen height

---

## States

Not applicable — the sheet itself is either present or absent.

---

## Accessibility

- Role: `dialog`
- Title announced on open
- Focus to the first interactive element on open
- Focus trapped in the sheet while open
- Return to the trigger on close

### Keyboard

| Key | Action |
|---|---|
| Tab / Shift+Tab | Navigation between interactive elements |
| Esc | Closes the sheet (where supported) |

---

## Usage

### When to use

- Display a list of options or actions (filters, sorting, sharing)
- Request a quick input without leaving the current screen
- Display a contextual detail or summary

### When NOT to use

- Navigate to another section of the app → standard navigation
- Complex form with many fields → full screen
- Replace a confirmation dialog with a title and a clear action button
- Display permanent or critical states

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ❌ | Not available |
| Android | ✅ | `spark-android/components/bottomsheet/`; Material3 animation |
| iOS | ✅ | Native UISheetPresentationController; iOS 26+: automatic Liquid Glass (do not override) |

### iOS-specific notes

- iOS 26+: the sheet uses the Liquid Glass system; the background content is visible and blurred
- Rounded corners and animation (spring with bounce) applied automatically
- Do not set a custom background color on iOS 26+

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 4382463 | ZH documentation | 2026-10-30 | HIGH |
