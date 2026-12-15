---
component: toast-snackbar
status: zh-draft
zh_source: 4382560
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/36d4af
platforms: [web, android, ios]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/toast-snackbar.png">
  <img alt="toast-snackbar" src="assets/light/toast-snackbar.png">
</picture>

# Component — Toast / Snackbar

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook `components-toast` (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Non-blocking contextual notification displayed temporarily. Called "Toast" on web and iOS, "Snackbar" on Android. Available on Web, Android and iOS.

---

## Anatomy

Not documented in ZH.

---

## Types & Variants

### Intents
- `Success` / `Error` / `Alert` / `Info`

### Tokens used
- `{Intent}Container`: background color
- `{Intent}`: 2px outline
- `On{Intent}Container`: text/icon color

---

## Sizes

- Default width: 400px
- Desktop placement: bottom-right
- Mobile placement: bottom-centered

---

## States

Not documented in ZH.

---

## Accessibility

Not documented in ZH.

### Animation (web)
- Enter: ease-decelerate-back, duration-400 (slides up from the bottom)
- Exit: ease-standard, duration-400 (slides down)

### Display durations
- Short: ~4s
- Long: ~10s
- Indefinite

### Close button
- Web: ✅ available
- Android: ✅ available
- iOS: ❌ (auto-dismiss HIG)

---

## Usage

### When to use
- Confirm a user action (e.g. "Listing published")
- Report a non-blocking error
- Inform briefly without interrupting the flow

### When NOT to use
- Actions requiring confirmation → use Modal/Dialog
- Persistent content → use Alert or Banner

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | Storybook `components-toast`; close button available |
| Android | ✅ | `spark-android/components/snackbars/`; close button available |
| iOS | ✅ | `spark-ios/components/Snackbar/`; auto-dismiss only (HIG) |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 4382560 | ZH documentation | 2026-10-30 | HIGH |
