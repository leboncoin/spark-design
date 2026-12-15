---
foundation: breakpoints
status: zh-draft
zh_source: 6315209
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/593dc9
platforms: [web, android, ios]
spec_drafted: 2026-10-30
dtcg_note: >-
  No tokens/definitions/breakpoints.json file identified.
  Values probably in packages/utils/theme/src/defaultTheme.ts (referenced by ZH Code shortcut).
---

# Foundation — Breakpoints & Grid

> **Status:** zh-draft — Zeroheight source only (2026-10-30)

---

## Overview

Spark defines 4 breakpoints and 3 responsive grid categories for Web, Android and iOS. The grid is based on centered columns with a fixed gutter.

---

## Breakpoints

| Name | Minimum width |
|---|---|
| `sm` | 640px |
| `md` | 768px |
| `lg` | 1024px |
| `xl` | 1280px |

Source: ZH Breakpoints page 6315209 (2026-10-30).

---

## Responsive grid

### Compact — Phone portrait (< 640px)

| Platform | Dimensions | Columns | Column width | Gutter | Offset |
|---|---|---|---|---|---|
| Web | 360×640 | 4 | 70px | lg (16px) | 0 |
| Android | 360×640 | 4 | 70px | lg (16px) | 0 |
| iOS | 375×812 | 4 | 74px | lg (16px) | 0 |

#### Compact — Phone landscape

| Platform | Dimensions | Columns | Column width | Gutter | Offset |
|---|---|---|---|---|---|
| Web | 640×360 | 6 | 72px | lg (16px) | 0 |
| Android | 640×360 | 6 | 72px | lg (16px) | 0 |
| iOS | 812×375 | 8 | 75px | lg (16px) | 0 |

---

### Medium — Tablet portrait (640px–1024px)

| Platform | Dimensions | Columns | Column width | Gutter | Offset |
|---|---|---|---|---|---|
| Web Tablet | 768×1024 | 8 | 72px | lg (16px) | 0 |
| Android Tablet | 800×1280 | 8 | 72px | lg (16px) | 0 |
| iOS Tablet | 768×1024 | 8 | 72px | lg (16px) | 0 |

---

### Expanded — Web Desktop (> 1024px)

| Columns | Column width | Gutter | Offset |
|---|---|---|---|
| 12 | 63px | xl (24px) | 0 |

---

## Usage

### When to use

- Use the Spark breakpoints for all responsive layout decisions
- Respect the 4 defined breakpoints — do not create new ones without DS Owner validation

### When NOT to use

- Do not use arbitrary values between breakpoints (e.g.: 900px) without a documented decision

---

## Platforms

| Aspect | Web | Android | iOS |
|---|---|---|---|
| Breakpoints | ✅ sm/md/lg/xl | ✅ adapted (800px tablet) | ✅ adapted (812px landscape) |
| Compact portrait columns | 4 | 4 | 4 |
| Expanded columns | 12 (web desktop only) | N/A | N/A |
| Standard gutter | lg = 16px | lg = 16px | lg = 16px |
| Expanded gutter | xl = 24px | N/A | N/A |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 6315209 | ZH documentation | 2026-10-30 | HIGH |
