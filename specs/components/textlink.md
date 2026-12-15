---
component: textlink
status: zh-draft
zh_source: 4382412
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/75ed11
platforms: [web, android, ios]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/textlink.png">
  <img alt="textlink" src="assets/light/textlink.png">
</picture>

# Component — TextLink

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook `components-textlink` (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Inline text link used for navigation or to trigger an action. Inherits the color and size of its parent container. Available on Web, Android and iOS.

---

## Anatomy

- A — Link text
- B — Icon (optional, leading or trailing)

---

## Types & Variants

### Types
- `Standard` — classic navigation link
- `With icon` — link with leading or trailing icon
- `Isolated` — **link that is semantically a button**; use when the action is not a navigation

> ⚠️ The `Isolated` type is rendered semantically as a `<button>` — it is not a link.

### Supported typography styles
`Body1` · `Body2` · `Caption` · `Link` · `Highlight`

---

## Sizes

The TextLink inherits the typography size of its parent context. No size of its own.

---

## States

Not explicitly documented in ZH. The component inherits the states of the parent text (color, underline on hover).

---

## Accessibility

- Inherits the parent's color → ensure sufficient contrast (4.5:1)
- `Isolated` type must be rendered as `<button>`, not `<a>`
- Link text must be explicit out of context (avoid "Click here")

---

## Usage

### When to use
- Navigate to another page or section (Standard)
- Offer a secondary inline action within a paragraph (Isolated)
- Recommended max length: **4 words**

### When NOT to use
- Primary actions → use `Button`
- Very long text → hard to scan

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | — |
| Android | ✅ | — |
| iOS | ✅ | — |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 4382412 | ZH documentation | 2026-10-30 | HIGH |
