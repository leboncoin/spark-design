---
component: segmented-control
status: zh-draft
zh_source: 8359512
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/049d6e
platforms: [web, android, ios]
spec_drafted: 2026-10-30
spec_updated: 2026-11-10
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/segmented-control.png">
  <img alt="segmented-control" src="assets/light/segmented-control.png">
</picture>

# Component — Segmented Control

> **Status:** zh-draft — Zeroheight + Figma Component Specs + Storybook sources (2026-11-06)
> ⚠️ Full web specs: Storybook `components-segmentedcontrol` (priority 1 source). This spec consolidates the ZH and Figma content.

---

## Overview

Linear set of 2 to 8 segments, each one working as a button. Single, mutually exclusive selection. The proposed choices modify a view or content **within the current context, on the same page** — they do not trigger navigation to another destination. Available on Web, Android and iOS (WIP).

---

## Anatomy

- A — Container
- B — Segmented Item (2–8)
- C — Icon left (optional)
- D — Label text
- E — Divider (multiline mode only)

---

## Types & Variants

- `Default` — 2 to 4 items, without dividers
- `Multiline` — 4 to 8 items, with dividers
- `With icons` — icon + text
- `Icon only`
- `Custom content` — any non-interactive content

### Rules
- < 2 items → use Radio or Checkbox
- > 4 items per row → switch to multiline or use Dropdown/Filter chips

---

## Sizes

| Dimension | Value |
|---|---|
| Height | 44px (default); adaptive if custom content |
| Min width | 215px |
| Max width | 720px |

### Shape
- Rounded-xl (24px) for container and items

### Spacing
- sm (4px) between segments
- sm between label/description/helper

---

## States

- Enabled empty
- Selected
- Hovered / Pressed
- Focused
- Disabled

---

## Accessibility

The segmented control follows the ARIA **radiogroup** pattern. These semantics are suited to mutually exclusive choices in a form or when switching views — they are not designed for navigation between pages.

### Roles

- **Root:** `role="radiogroup"` — represents a group of mutually exclusive choices.
- **Item:** `role="radio"` with `aria-checked` managed automatically.
- **Visual indicator:** purely decorative, rendered with `aria-hidden="true"`.

> Source: [ARIA Authoring Practices Guide — Radio Group Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/radio/)

### Keyboard navigation

- `Tab`: enters the group — **a single focus point** (roving tabindex, requirement of the ARIA radiogroup pattern)
- `Shift+Tab`: leaves the group
- `Arrow Left / Arrow Right`: previous / next segment within the group
- `Home`: first segment
- `End`: last segment
- `Enter / Space`: selects the focused segment

> Roving tabindex means that the arrow keys, not Tab, are used to move between items. This is the behavior screen readers expect for a `radiogroup`.

### Accessible naming

- **With `FormField`:** the `aria-labelledby` / `aria-describedby` associations are managed automatically. This is the recommended approach when the component is used as a form input.
- **Without `FormField` (view-switching usage):** provide an `aria-label` or `aria-labelledby` directly on the root component. Example: `aria-label="Choose the view"`. Without an accessible name, the group has no context for assistive technologies.
- **Icon only items:** an `aria-label` is required on each item. Without visible text, the item has no accessible name — WCAG 2.1 SC 4.1.2 requirement (Name, Role, Value).

> Sources: Spark Storybook `components-segmentedcontrol`; [WCAG 2.1 SC 4.1.2](https://www.w3.org/TR/WCAG21/#name-role-value)

### Zoom and readability
- 200% zoom without loss of readability or functionality.

---

## Usage

### Core principle

The segmented control modifies a view or content **within the current context, on the same page**. The selection is immediate and affects what is displayed around the component. It does not navigate to another page. If it does, it is not the right component.

> Source: Figma Component Specs — Overview node 65227:17650; Storybook `components-segmentedcontrol`

### When to use
- Display mutually exclusive options compactly
- Switch views (grid/list) or display mode within the current page
- Toggle between periods or filters affecting the content displayed below (e.g. Day / Week / Month)
- Section filters — no navigation

### When NOT to use
- More than 8 options → use Dropdown (Select)
- Long or complex labels → use RadioGroup
- Multiple selections → use Checkboxes or Filter chips
- Navigation to another page → use a link or a dedicated navigation component
- Quick switching between options not needed → use Dropdown

---

### Do / Don't

#### ✅ Do — Switch views within the same screen

A **"Grid / List"** segmented control above a search result: each segment redisplays the same content in a different layout. The URL does not change, the context stays the same.

#### ❌ Don't — Redirect to another page

A segmented control where each segment loads a new page or changes the URL. In this case, use a link or an appropriate navigation element. The component keeps the `role="radio"` semantics regardless of the actual effect of the action — if the action is a navigation, this role is incorrect and misleads assistive technologies.

#### ✅ Do — Chips to filter or select

Chips allow filtering listings by category. They are suitable when the selection can be multiple, when the number of options is variable, or when the segmented control would be too rigid. If the segmented control appearance is desired but the need is that of a filter, Chips are an acceptable visual compromise — provided their accessible role matches the actual usage (selection chip, filter chip).

#### ❌ Don't — Choose a component for its appearance only

Do not use a segmented control or tabs simply because they visually look like what you want. The semantics, keyboard behavior and accessible role must match the actual intent of the component. Choose the component based on its behavior, not its style.

#### ❌ Don't — Use the segmented control to navigate to another page

If each segment loads a new page (URL changes), use a **Card** (default or custom) instead. Cards are designed to redirect the user; the segmented control is not.

> Source: Figma Component Specs — node 65227:17650

---

### Comparison with related components

| Component | ARIA role | Main usage | Navigation to another page? |
|---|---|---|---|
| Segmented Control | `radiogroup` / `radio` | Switch view or mode within the current context | No |
| Tabs | `tablist` / `tab` / `tabpanel` | Toggle between associated content panels on the same page | No (depending on the actual implementation) |
| Chips (filter/selection) | `option` or `checkbox` | Filter or select items, potentially multiple selection | No |
| Select | `listbox` | Choose an option from a dropdown list, more than 8 options | No |
| Card | — | Redirect to another page (default or custom) | Yes |
| Selection card | `radiogroup` / `checkbox` | Visual selection of an option (single or multiple) in a card | No |
| Link / Navigation | `link` | Navigate to another page or destination | Yes |

> **Note on Tabs:** Tabs are designed to show and hide content panels on the same page — each tab is associated with a panel via `aria-controls` and `aria-labelledby`. If tabs are used to navigate to new pages, the expected ARIA relationships and keyboard behavior (focus moving to the associated panel) no longer match what happens. This use case falls outside the Tabs pattern. Source: [ARIA APG — Tabs Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/).
>
> Tabs are therefore not a generic alternative to the segmented control for navigation between pages — their role depends on their actual behavior.

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | Storybook `components-segmentedcontrol` |
| Android | ✅ | `spark-android/components/segmentedcontrol/` |
| iOS | ⚠️ | WIP |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 8359512 | ZH documentation | 2026-10-30 | HIGH |
| [Figma Component Specs — node 65227:17270](https://www.figma.com/design/0QchRdipAVuvVoDfTjLrgQ/Spark-Component-Specs?node-id=65227-17270&m=dev) | Spec anatomy/types/behavior | 2026-11-06 | HIGH |
| [Figma Component Specs — node 65227:17650](https://www.figma.com/design/0QchRdipAVuvVoDfTjLrgQ/Spark-Component-Specs?node-id=65227-17650&m=dev) | Overview/Usage/Related — updated | 2026-11-10 | HIGH |
| Storybook `components-segmentedcontrol` | Web API, accessibility | 2026-11-06 | HIGH |
| ARIA APG — Radio Group Pattern | ARIA normative reference | — | AUTHORITATIVE |
| ARIA APG — Tabs Pattern | ARIA normative reference | — | AUTHORITATIVE |
| WCAG 2.1 SC 4.1.2 | Accessibility normative requirement | — | AUTHORITATIVE |
