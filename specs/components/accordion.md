---
component: accordion
status: zh-draft
zh_source: 5825202
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/98b03d
platforms: [web]
spec_drafted: 2026-10-30
---

# Component — Accordion

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook `components-accordion` (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Vertical set of interactive headers used to show or hide their associated content. **Web only** — Android not available, iOS not applicable. Use sparingly: increases interaction cost.

---

## Anatomy

- A — Accordion Item (expanded)
- B — Accordion Item (collapsed)
- C — **Accordion Header** — show/hide trigger (caret required)
- D — Header Content slot (optional — atomic components related to the title only)
- E — **Accordion Content** — shown/hidden content
- F — Border (optional)
- G — Background (optional)

---

## Types & Variants

### Expansion variants
- `Single item` *(default)* — only one item open at a time
- `Expand multiple` — several items open simultaneously
- `Expanded by default` — one item open on load

### Intents
- `Default` (surface) — white header, outline border, neutral caret
- `Support` — Support-colored header, On Support Container text

### Default style
- Outlined, Single item

---

## Sizes

- Header min-height: **48px**
- Header font size: free, 14px–24px recommended, `Highlight` (bold) advised
- Header text max: 2 lines (ellipsis truncation beyond)
- Shape: **Rounded-lg**

### Spacing
- Header padding: `md` horizontal · `lg` vertical
- Content padding: `lg` vertical & horizontal
- Gap between accordions: `lg` horizontal

---

## States

| State | Description |
|---|---|
| Enabled | Default state |
| Disabled | Reduced opacity (Dim 3) — on the whole accordion or an item |
| Hovered | Surface Hover without animation |
| Focused | 2px outline + Surface Hover background |

---

## Accessibility

- Keyboard: `Tab` to focus the header; `Space` or `Enter` to activate
- Screen reader: role `button`, announces the purpose and state (expanded/collapsed)
- Mobile screen reader: swipe to focus, double tap to activate
- Adheres to the [Disclosure (Show/Hide) Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/)
- **Do not nest accordions inside accordions** (a11y recommendation)
- Reduced motion: animation disabled if `prefers-reduced-motion`

### Collapsible behaviour
Reusable behaviour (Trigger slot + Content slot):
- Animation: `ease-standard` + `duration-250` + `opacity`

---

## Usage

### When to use
- FAQ, settings sections, thematic guides
- Content that can be grouped under clear titles
- When the user only needs part of the content

### When NOT to use
- Critical content required to be immediately visible
- Linear or sequential process
- Main navigation
- Small amount of information that can be displayed directly
- More than 8 sections → consider an alternative
- Forms where the user must provide information

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | — |
| Android | ❌ | Not available |
| iOS | ❌ | Not applicable |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 5825202 | ZH documentation | 2026-10-30 | HIGH |
