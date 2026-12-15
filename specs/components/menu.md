---
component: menu
status: zh-draft
zh_source: 8440913
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/799d00
platforms: [web, android, ios]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/menu.png">
  <img alt="menu" src="assets/light/menu.png">
</picture>

# Component — Menu

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Contextual list of actions or options triggered by a user interaction. Appears anchored to the trigger and disappears after selection or a click outside. Does not persist on screen. Available on Web, Android, iOS.

---

## Anatomy

- **Trigger**: element that opens the Menu (wraps the control)
- **A — Container**: temporary surface
- **B — Menu Item**: action row
- **C — Leading Icon** (optional): left icon
- **D — Label**: action text (1–3 words)
- **E — Trailing Icon** (optional): right icon (e.g. chevron for submenu)
- **F — Trailing Text** (optional): additional text on the right
- **G — Divider** (optional): separator between groups
- **H — Section Header** (optional): non-interactive label to name a group

---

## Types & Variants

| Type | Description |
|---|---|
| Simple Menu | Text-only items |
| Icon Menu | Items with leading icon |
| Menu with Dividers | Groups separated by dividers |
| Menu with Section Headers | Groups named by non-interactive labels (≥ 3 groups) |
| Cascading / Submenu | Items with trailing chevron → nested submenu (max 3 levels) |
| Destructive Menu | Includes ≥ 1 destructive action (Error color) |
| Single/Multi-selection | Check icon to indicate selected items |
| With link items | Items that navigate to other pages |

---

## Sizes

- **Item height**: 48px
- **Container width**: min 112px / max 280px (adapts to the longest label)

---

## States

| State | Description |
|---|---|
| Default | — |
| Hover | Highlight on hover |
| Focus | Visible focus ring |
| Actived | Active/pressed state |
| Disabled | Announced as "unavailable" to AT |
| Destructive | Error color, positioned last with a divider |

---

## Accessibility

- Tab+Enter/Space: opens the menu from the trigger
- ArrowDown/Up: navigates between items
- Home/End: first/last item
- Enter: selects the focused item
- Escape: closes the menu, returns to the trigger
- Focus trapped in the menu; returns to the trigger on close
- Label of each item announced on focus
- Disabled items announced as unavailable
- Section headers announced as group labels

---

## Usage

### When to use

- Offer a list of actions related to a specific element or context
- Provide secondary actions that don't fit in the main UI
- Destructive actions in a controlled setting

### When NOT to use

- Only 2 options → prefer a toggle or a segmented control
- Options requiring a form or confirmation → dialog or bottom sheet
- Navigation between views → tabs or navigation drawer
- Multiple selections → dropdown

### Content rules

- Short labels (1–3 words), action-oriented (verb + noun if needed): "Edit", "Delete", "Copy link"
- Sentence case, no title case
- Destructive actions last, separated by a divider
- Consistent icons: all or none in a group

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | Storybook `components-menu` |
| Android | ✅ | `spark-android/components/menu/` |
| iOS | ✅ | Not documented in ZH — to be verified |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 8440913 | ZH documentation | 2026-10-30 | HIGH |
