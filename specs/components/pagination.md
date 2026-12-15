---
component: pagination
status: zh-draft
zh_source: 4382422
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/311949
platforms: [web]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/pagination.png">
  <img alt="pagination" src="assets/light/pagination.png">
</picture>

# Component — Pagination

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Divides a large volume of content into pages. Avoids cognitive overload, gives a sense of the data size and lets the user control their navigation. **Web only.**

---

## Anatomy

- **A — Previous trigger**: Ghost IconButton md (← or ⟵)
- **B — Page item**: Ghost + Filled Button md (page number)
- **C — Next trigger**: Ghost IconButton md (→ or ⟶)
- **D — First trigger** (optional): goes to the first page (without truncation)
- **E — Last trigger** (optional): goes to the last page (without truncation)

---

## Types & Variants

| Type | Description |
|---|---|
| Default (with truncation) | Automatic truncation with ellipsis; first/last not required |
| Without truncation | Max 7 visible items; first and last recommended |

---

## Sizes

- **A single size: Medium**
- Page item: 44px height / width adapts to content
- Previous/Next: 44×44px
- Spacing between items: `md` (8px)

---

## States

| State | Description |
|---|---|
| Default | Ghost button |
| Current page | Filled button (active page) |
| Hover | Highlight on hover |
| Focused | Visible focus ring |
| Previous disabled | When on the first page |
| Next disabled | When on the last page |
| Both disabled | When there is only one page |

---

## Accessibility

- Unique name for the pagination navigation (several navs possible on a page)
- Additional text for links: "Goto Page 1"
- Current page marked as active
- Full keyboard navigation

### Keyboard

| Key | Action |
|---|---|
| Tab | Moves focus between focusable elements |
| Shift+Tab | Focus backwards |
| Enter | Activates the focused pagination link |
| ←/→ Arrow | Navigation between links without losing focus |

---

## Usage

### When to use

- Large list (performance + cognitive load)
- API already paginated

### When NOT to use

- Short lists or infinite scroll

### Rules

- Recommendation: an **odd** number of visible items (the active page stays centered)
- On mobile: max 7 items to avoid line wrapping
- More than 7 pages → use the version with truncation
- Do not mix types (with and without truncation)

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | Storybook `components-pagination` |
| Android | ❌ | Not available |
| iOS | ❌ | Not available |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 4382422 | ZH documentation | 2026-10-30 | HIGH |
