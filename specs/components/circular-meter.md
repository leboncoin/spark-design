---
component: circular-meter
status: zh-draft
zh_source: 8100844
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/35093b
platforms: [web]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/circular-meter.png">
  <img alt="circular-meter" src="assets/light/circular-meter.png">
</picture>

# Component — Circular Meter

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook `components-circularmeter` (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Circular indicator displaying a proportional value (0–100%) as an arc. **Web only.** Non-interactive. Clockwise.

---

## Anatomy

- A — Track (full arc = 100%)
- B — Indicator (active arc based on the value)
- C — Central content: value, label, icon or image (depending on variant)

---

## Types & Variants

### Central content variants
- `value-only` — displays only the percentage
- `value + label` — percentage + descriptive text
- `icon` — central icon
- `image` — central image

### Feedback logic (configurable)
| Value range | Default intent |
|---|---|
| 0–40% | Error |
| 40–70% | Warning |
| 70–100% | Success |

> The feedback logic is configurable.

---

## Sizes

| Size | Diameter |
|---|---|
| `sm` | 24px |
| `md` | 64px |
| `lg` | 96px *(default)* |
| `xl` | 128px |

---

## States

Non-interactive component — no hover/focus/pressed states.

---

## Accessibility

- `aria-valuenow` required to expose the value to screen readers
- Do not rely on color alone to communicate the value

---

## Usage

### When to use
- Display a score or completion rate in a visual and compact way
- When vertical space is limited and the data is a single value

### When NOT to use
- Compare multiple values → use another component
- Ongoing process (progressive loading) → use `ProgressBar`
- Android or iOS → component not available

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | All sizes available |
| Android | ❌ | Not available |
| iOS | ❌ | Not available |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 8100844 | ZH documentation | 2026-10-30 | HIGH |
