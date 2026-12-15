---
component: spinner
status: zh-draft
zh_source: 4431823
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/7651da
platforms: [web, android, ios]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/spinner.png">
  <img alt="spinner" src="assets/light/spinner.png">
</picture>

# Component — Spinner

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook `components-spinner` (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Animated circular icon indicating an ongoing process or loading. Non-interactive. Available on Web, Android and iOS.

---

## Anatomy

- A — Rotating circle with a 2px border (`border-md`): one solid segment, one transparent segment creating the rotating effect.

---

## Types & Variants

### Types
- `Indeterminate` — continuous rotation without percentage indication *(default, all platforms)*
- `Determinate` — **Android only** — when the progress percentage is known

### Intents
`Support` *(default)* · `Main` · `Accent` · `Success` · `Alert` · `Error` · `Info` · `Neutral`

---

## Sizes

| Size | Diameter | Note |
|---|---|---|
| `Small` | 20px | — |
| `Medium` | 28px | *(default)* |
| `Full` | 100% of the container | **Web only** — adapts to its parent |

> The `Current` size (web) adapts to the text size and color of the context — used notably for buttons in loading state.

---

## States

Non-interactive — no hover/focus/pressed states.

### Animation
- Rotation: 1 second, `linear`, infinite
- Shape: `rounded-full` invariant

---

## Accessibility

- `role="status"` required
- `aria-label` required (e.g. `aria-label="Loading"`) — text not visible but announced by screen readers
- Does not receive keyboard focus

---

## Usage

### When to use
- Action or process that takes time and requires the user to wait
- Loading content in a page, section or overlay
- Button in loading state (web only)

### When NOT to use
- Very short wait (< 300ms)
- Known progress → use `ProgressBar`
- Disruptive layout shift → use `Skeleton` instead
- Do not display multiple spinners simultaneously on the same screen

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | `Full` size available; loading button |
| Android | ✅ | Determinate type available |
| iOS | ✅ | Indeterminate only |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 4431823 | ZH documentation | 2026-10-30 | HIGH |
