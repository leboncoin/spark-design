---
component: alert-dialog
status: zh-draft
zh_source: 5121687
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/991cc1
platforms: [web]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/alert-dialog.png">
  <img alt="alert-dialog" src="assets/light/alert-dialog.png">
</picture>

# Component — Alert Dialog

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook (priority 1 source). Android and iOS use native components.

---

## Overview

Blocking modal window that interrupts the user for a critical confirmation or a mandatory action. Different from the standard Dialog: clicking the overlay **does not close** the Alert Dialog. **Web only** (Android and iOS use the platform's native components).

### Alert Dialog vs Dialog

| Alert Dialog | Dialog |
|---|---|
| Urgent, irreversible, blocking situations | Flexible, info display, input, options |
| The user MUST respond before continuing | Not necessarily blocking |
| Overlay click = does NOT close | Overlay click = closes the dialog |

---

## Anatomy

- **A — Trigger** (AlertDialog.Trigger): triggers opening (Button, Textlink); absent if system event
- **B — Header** (AlertDialog.Header + Title): sticky title, always visible; `AlertDialog.Title` **required** for a11y (use VisuallyHidden if visually hidden)
- **C — Content** (AlertDialog.Content): global wrapper (shape, size, position)
- **D — Body** (AlertDialog.Body): main content — text, images, forms; scrollable if content exceeds the max height
- **E — Footer** (AlertDialog.Footer): contains Cancel + Action buttons, sticky; at least 1 closing action required
- **F — Overlay** (AlertDialog.Overlay): semi-transparent background; always present; click = does NOT close
- **G — Scroll bar**: appears automatically when the Body exceeds the max height

---

## Types & Variants

| Type | Description |
|---|---|
| Default | Title + description + Cancel + Action |
| Controlled | State managed externally (e.g. API error, automatic notification) |
| With Fade | Gradient at the top/bottom of the Body to signal scrollable content |
| With Inset | Body without padding — for full-width content (image, card, map) |
| With Forward Focus | Focus redirected to a specific element (e.g. form field in the Body) |

---

## Sizes

- **Width**: min 288px / max 672px; responsive between these values
- **Height**: no fixed height; adapts to content; max 80% of the page height
- **Mobile**: Footer buttons can be stacked vertically

---

## States

Not applicable to the global component — states are carried by the internal buttons and interactive elements.

---

## Accessibility

- ARIA role: `alertdialog` (urgent, requires immediate interaction)
- `AlertDialog.Title` = accessible name; rendered as `<h2>` in the HTML hierarchy
- `AlertDialog.Description` = accessible description (if plain text)
- Focus on open: to the **Cancel button** by default (safety — avoids accidental destructive action)
- Focus trapped in the dialog while open
- Closing: return to the Trigger; if the Trigger no longer exists → configure `finalFocus`
- Escape: closes the dialog (if an internal element is open, Escape closes it first)
- 4 Spark themes supported (light, dark, light-more-contrast, dark-more-contrast)

### Keyboard

| Key | Action |
|---|---|
| Space / Enter | Opens/closes |
| Tab | Focus next element (trapped in the dialog) |
| Shift+Tab | Focus previous element |
| Esc | Closes and focuses the Trigger |

---

## Usage

### When to use

- Confirm a destructive or irreversible action ("Delete this listing?")
- Expose a critical error blocking progress
- Require an explicit decision before continuing

### When NOT to use

- Passive notification or message → Toast or inline Alert
- Complex input → Dialog or dedicated form
- Low-risk or reversible confirmation → Dialog
- Long content (not designed for reading)

### Content rules

- **Title**: short, direct, specific; "Delete this listing?" > "Warning"
- **Body**: explain the consequences; concise
- **Buttons**: min 1, max 2; primary action vs Cancel clearly differentiated
  - Destructive action: `Intent=Danger`
  - Confirmation: `Intent=Main`
  - Cancel: `Design=Ghost` or `Outlined`
- Clear labels: "Delete" + "Cancel" > "Yes" + "No"

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | Storybook `components-alertdialog` |
| Android | ⚠️ | Uses the native Android component — `spark-android/components/dialog/` |
| iOS | ⚠️ | Uses the native iOS component |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 5121687 | ZH documentation | 2026-10-30 | HIGH |
