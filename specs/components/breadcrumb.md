---
component: breadcrumb
status: zh-draft
zh_source: 4382563
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/7412aa
platforms: [web]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/breadcrumb.png">
  <img alt="breadcrumb" src="assets/light/breadcrumb.png">
</picture>

# Component — Breadcrumb

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ ZH status: In progress. Full web specs: Storybook (priority 1 source).

---

## Overview

List of links used to see a page's position in the site hierarchy and to navigate to parent pages. **Web only.**

---

## Anatomy

- **A — Textlink**: links to previous pages in the path (underlined, Neutral intent)
- **B — Separator**: arrow icon between each element
- **C — Current page**: plain unlinked text (current page)

---

## Types & Variants

A single type. Content customizable through the textlinks and the current page text.

---

## Sizes

- Font size: **Caption**

---

## States

- Textlinks: see the [textlink.md](textlink.md) spec for interactive states
- Current page: selectable/focusable but without action

---

## Accessibility

- The current page must be focusable/clickable (for keyboard navigation and AT)
- The breadcrumb must always be at the top of the page, **before** the `<main>` tag
- Neutral intent for links: intentionally low visual hierarchy

---

## Usage

### When to use

- Indicate the position in a multi-level navigation hierarchy
- Allow going back up to parent pages

### When NOT to use

- On pages without hierarchy or without parent levels
- On mobile if space is insufficient (can be hidden)

### Content rules

- Text of each textlink: short and explicit
- Truncation possible if needed

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | Storybook `components-breadcrumb` |
| Android | ❌ | Not available |
| iOS | ❌ | Not available |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 4382563 | ZH documentation (In progress) | 2026-10-30 | MEDIUM |
