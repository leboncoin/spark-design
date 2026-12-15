---
foundation: z-index
status: zh-draft
zh_source: 4253223
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/071068
platforms: [web]
spec_drafted: 2026-10-30
dtcg_note: >-
  No tokens/definitions/z-index.json file identified.
  Values probably in packages/utils/theme/src/defaultTheme.ts (referenced by ZH Code shortcut).
---

# Foundation — Z-index

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> Web only — z-index is a CSS concept, not natively applicable on Android/iOS.

---

## Overview

Spark defines 11 named z-index levels to control the stacking hierarchy of web elements. Use the semantic names rather than raw values.

---

## Tokens

| Name | Value | Usage |
|---|---|---|
| `hide` | −1 | Hide behind other elements |
| `base` | 0 | Base level |
| `raised` | 1 | Slightly above the normal flow |
| `dropdown` | 1000 | Dropdown menus, select |
| `sticky` | 1100 | Sticky elements (headers, footers) |
| `overlay` | 1300 | Overlay backdrops (modals, drawers) |
| `modal` | 1400 | Dialogs, modals |
| `popover` | 1500 | Popovers, light tooltips |
| `skipLink` | 1600 | "skip to content" accessibility link |
| `toast` | 1700 | Toasts, snackbars |
| `tooltip` | 1800 | Tooltips — highest level |

Source: ZH z-index page 4253223 (2026-10-30).

---

## Usage

### Rules

- **Always use the semantic names** (`modal`, `tooltip`) — never hardcode a raw value (e.g.: `z-index: 9999`)
- Respect the hierarchy: an overlay must always be below the modal that covers it
- Spark components use these values — do not bypass them locally

### Relation with components

| Component | Expected z-index |
|---|---|
| Dropdown, Select, Menu | `dropdown` (1000) |
| Sticky headers | `sticky` (1100) |
| Modal, AlertDialog, Drawer | `overlay` (1300) + `modal` (1400) |
| Popover | `popover` (1500) |
| Toast, Snackbar | `toast` (1700) |
| Tooltip | `tooltip` (1800) |

---

## Platforms

| Platform | Status |
|---|---|
| Web | ✅ CSS z-index — implemented in `defaultTheme.ts` |
| Android | N/A — Material Design elevation (`Elevation.kt`) |
| iOS | N/A — UIKit/SwiftUI view architecture |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 4253223 | ZH documentation | 2026-10-30 | HIGH |
