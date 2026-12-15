---
component: table
status: zh-draft
zh_source: 8560631
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/350b57
platforms: [web]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/table.png">
  <img alt="table" src="assets/light/table.png">
</picture>

# Component — Table

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Component displaying data in rows and columns to compare and scan information. **Web only** — on apps, the Table is not available (exploration of a List component in progress).

---

## Anatomy

- **A — Container**: global wrapper (border-radius 8px, Base.Background Variant)
- **B — Table Bulk editing**: bulk actions bar (optional)
- **C — Table Header**: column titles, 64px by default; can contain sort, global selection, density, filter controls
- **D — Rows**: each row represents a record, 76px by default
- **E — Selection Checkbox**: Spark Checkbox in the first column (optional)
- **F — Cells**: row/column intersection; can contain text, data, non-interactive elements (tags, segmented gauges, images) or interactive ones (switches, buttons)
- **G — Actions**: buttons or menus for per-row actions (edit, delete, view) — recommended at the end of the table
- **H — Pagination**: Spark Pagination (optional)

---

## Types & Variants

- **Simple table**: text + subtext cells
- **Numeric**: numeric cells (costs, percentages, stats)
- **With interactive element**: Ghost underlined buttons, IconButton, IconButton+Menu
- **With Pagination**: Spark Pagination at the bottom
- **With Image**: images in cells (recommended in the first column)

---

## Sizes

- **Header**: 64px by default; adapts to content
- **Cell**: 76px by default; adapts to content
- **Width**: adapts to the available space

### Spacing

- Cell: horizontal padding lg (16px), adaptive vertical padding
- Header: horizontal padding lg (16px)

---

## States

| State | Description |
|---|---|
| Default / Enabled | Surface bg, border Outline Dim2 1px |
| Hovered / Pressed | Surface Hover bg (`States.Surface Hover`) |
| Selected | Support Container bg, border 2px center, border-radius 16px |
| Focused | Surface Hover bg + visible focus ring |
| Disabled | opacity 40% |

---

## Accessibility

- Prefer semantic HTML `<table>` for reading/comparison
- Use `<caption>` (visible or visually hidden) or `aria-labelledby` to name the table
- `<th scope="col">` for column headers; `<th scope="row">` for row headers
- Sorting: `aria-sort` on sortable `<th>` (`none | ascending | descending`)
- Checkboxes: "Select all rows" / "Select row {identifier}"; indeterminate correctly exposed
- Announce dynamic changes via `aria-live="polite"` after sort/filter/pagination
- Visible focus on all interactive elements (sortable headers, actions, links, checkboxes)
- Logical tab order: toolbar/filters → sortable headers → global actions → per-row actions/cells

---

## Usage

### When to use

- Users need to scan and compare multiple attributes across many items
- Data must stay aligned (consistent columns, formats, units)
- The experience benefits from a dense view (many items visible at once)

### When NOT to use

- Items better understood one by one → Spark Card / List
- Only 1-2 columns and few items → Spark List
- On mobile if multi-column comparison is not the main goal

### Content rules

- Column headers: short, explicit, with unit if relevant ("Price (€)")
- Missing values: use "—" (no empty cell)
- Dates, currencies, units: consistent throughout the table
- Optional truncation; prefer full text for a11y

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | Complete component with responsive |
| Android | ❌ | Not available — List exploration in progress |
| iOS | ❌ | Not available |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 8560631 | ZH documentation | 2026-10-30 | HIGH |
