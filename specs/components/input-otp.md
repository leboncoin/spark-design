---
component: input-otp
status: zh-draft
zh_source: 8151246
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/843453
platforms: [web]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/input-otp.png">
  <img alt="input-otp" src="assets/light/input-otp.png">
</picture>

# Component — Input OTP

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook `components-inputotp` (priority 1 source). This spec consolidates the ZH content.

---

## Overview

Input field for one-time codes (OTP/2FA). Available on Web only. iOS has a dedicated component.

---

## Anatomy

- A — Input Group
- B — Individual Slot (4 to 8 slots)
- C — Value / Placeholder
- D — Separator (optional)

### Size
- Slot: 40×50px
- Group height: 50px

---

## Types & Variants

- Classic numeric OTP (4–8 digits)
- Read-only / Disabled filled

### Content
- `Display 2` for the value
- `Body 1` for the label (optional via FormField)
- `Caption` for the helper text (optional via FormField)

---

## Sizes

Not documented in ZH (a single default size).

---

## States

- Empty
- Filled
- Actived (active slot)
- Hover
- Focused
- Error
- Disabled

---

## Accessibility

- Each slot labeled "Digit X of N"
- Announces "Code complete" when all slots are filled
- Zoom 200% without loss of functionality

### Keyboard navigation
- `Tab / Shift+Tab`: enter/exit the component
- `Arrow Right`: next slot
- `Arrow Left`: previous slot

### Delete behavior
- Slot with a value → clear and stay
- Empty slot → go back to the previous slot and clear

### Haptic (mobile)
- Only upon successful entry of the complete code

---

## Usage

### When to use
- 2FA/MFA verification with a short numeric code (4–6 digits)
- Codes sent by SMS, email or authentication app

### When NOT to use
- Passwords or long codes → use standard Input
- When a more robust alternative is available (biometrics, passkeys)

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | Storybook via FormField Storybook |
| Android | ⚠️ | Not documented in ZH; NOT_SEARCHED |
| iOS | ⚠️ | `spark-ios/components/InputOTP/` — listed in iOS README |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 8151246 | ZH documentation | 2026-10-30 | HIGH |
