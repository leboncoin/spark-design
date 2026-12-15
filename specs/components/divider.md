---
component: divider
status: zh-draft
zh_source: 4388369
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/867b47
platforms: [web, android]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/divider.png">
  <img alt="divider" src="assets/light/divider.png">
</picture>

# Component — Divider

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook `components-divider` (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Thin line separating and distinguishing content sections to reinforce visual hierarchy. Decorative, non-interactive element. Available on **Web and Android** — iOS in progress in ZH.

---

## Anatomy

- A — Divider (line)
- B — Label (optional, centered)

---

## Types & Variants

| Type | Thickness | Color | Width | Usage |
|---|---|---|---|---|
| `Default` | 1px | Outline Dim3 | Fill content | Separate content on the same topic (low hierarchy) |
| `Module` | 4px | Outline Dim4 | Full width | Separate different topics (strong hierarchy) |
| `With Label` | 1px | Outline Dim3 | Fill content | Offer several action options |

> Hierarchy: `Default` = light separator / `Module` = strong separator (use sparingly)

### Color depending on context
- On `Surface` or `Background`: `Outline Dim3`
- On a colored container: `On [COLOR] Container Dim3`

---

## Sizes

- **Without label**: height 1px, width 100%
- **With label**: height 24px (Body1 line-height)
- The label truncates with an ellipsis on overflow

---

## States

No interactive states — decorative component.

---

## Accessibility

- Web: `<hr>` element with role `separator` — announced by screen readers as "Horizontal Splitter"
- If purely decorative: add `aria-hidden="true"`
- `<decorative>` flag: removes the `separator` role, the screen reader reads the inner content but the separator is aesthetic only
- No minimum contrast constraint (decorative element)

---

## Usage

### When to use
- Separate groups of similar content
- Separate lists
- Create visual contrast between two areas

### When NOT to use
- Use white space instead of multiple separators
- Do not end a list with a divider
- Do not use a `Module` to separate items of the same list

---

## Orientations

- **Horizontal** *(default)*
- **Vertical**

## Label (With Label variant)

- Label alignment: `Start` / `Center` / `End`
- Label truncated with an ellipsis when it exceeds the width

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | Native `<hr>`; `spark-android/.../divider/` |
| Android | ✅ | `spark-android/.../divider/` |
| iOS | ⚠️ | "In progress" in the ZH documentation |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 4388369 | ZH documentation | 2026-10-30 | HIGH |
