---
component: icon-button
status: zh-draft
zh_source: 4462019
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/2352e9
platforms: [web, android, ios]
spec_drafted: 2026-10-30
pilot_archived: archive/migration/icon-button-intelligence-pilot-2026-10-08.md
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/icon-button.png">
  <img alt="icon-button" src="assets/light/icon-button.png">
</picture>

# Component — Icon Button

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook (priority 1 source). This spec consolidates the ZH content.
> ℹ️ Detailed pilot available in `archive/migration/icon-button-intelligence-pilot-2026-10-08.md`

---

## Overview

Icon-only button without a visible label. Triggers an action with a single icon. Always accompanied by a mandatory accessible label (`aria-label`). Available on Web, Android, iOS.

---

## Anatomy

- **Container**: background + border-radius + padding
- **Icon**: centered SVG icon, mandatory

---

## Types & Variants

### Appearances

| Appearance | Description |
|---|---|
| `Filled` | Solid background |
| `Tinted` | Light tinted background |
| `Outlined` | Outline without solid background |
| `Ghost` | Transparent, no outline |
| `Contrast` | High contrast |
| `Feedback` | Visual feedback (feedback state) |

### Intents

`Main` · `Support` · `AI` *(new)* · `Accent` · `Surface` · `Danger` · `Success` · `Info` · `Alert` · `Neutral`

---

## Sizes

| Size | Container height | Icon size |
|---|---|---|
| `sm` | 32px | 16px |
| `md` | 44px | 16px |
| `lg` | 56px | 24px |

> ⚠️ `size=small` is **web only** (touch accessibility reasons) — confirmed by DS Owner decision [SPARK-IB-001](../../decisions/component/SPARK-IB-001-small-size.json).

---

## States

| State | Web | Android | iOS |
|---|---|---|---|
| Default | ✅ | ✅ | ✅ |
| Disabled | ✅ | ✅ | ✅ |
| Focused | ✅ | ✅ | ✅ |
| Hovered/Pressed | ✅ | ✅ | ✅ |
| Loading | ✅ (replaces icon with spinner) | ✅ | ❌ |
| Toggle | ✅ (click to toggle active/inactive) | ✅ | ✅ |

---

## Accessibility

- **`aria-label` mandatory** on web (TypeScript enforced) — icon-only = no natural alternative text
- **`contentDescription`** mandatory on Android (Compose Material convention)
- **`accessibilityLabel`** mandatory on iOS
- `aria-disabled` on web: preserves keyboard navigation (tab order), blocks activation
- `size=small` excluded from apps to respect minimum touch sizes (44pt Apple HIG, 48dp Material)

---

## Usage

### When to use

- Clear action, universally recognized through the icon alone
- Constrained space where a text label cannot fit
- Secondary actions in a toolbar

### When NOT to use

- Ambiguous action without a label → use a Button with text
- If the icon is not immediately understandable by the target user

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | Storybook `components-iconbutton` |
| Android | ✅ | 5 composables (`IconButtonFilled`, `IconButtonTinted`, `IconButtonOutlined`, `IconButtonGhost`, `IconButtonContrast`) — `spark-android/components/iconbuttons/` |
| iOS | ✅ | Implemented via icon-only `SparkButton` — `IconButtonView` deprecated |

> Shape: `rounded-full` according to ZH (invariant). ⚠️ The 2026-10-08 pilot documented shape as configurable on web/iOS — unresolved divergence, to be verified in Storybook.

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 4462019 | ZH documentation | 2026-10-30 | HIGH |
| Pilot icon-button-intelligence-pilot-2026-10-08.md | Pilot ComponentIntelligenceRecord | 2026-10-08 | MEDIUM (historical) |
