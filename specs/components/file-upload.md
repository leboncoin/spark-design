---
component: file-upload
status: zh-draft
zh_source: 7640801
zh_url: https://adevinta.zeroheight.com/styleguide/s/100904/p/737568
platforms: [web, android]
spec_drafted: 2026-10-30
---

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark/file-upload.png">
  <img alt="file-upload" src="assets/light/file-upload.png">
</picture>

# Component — FileUpload

> **Status:** zh-draft — Zeroheight source only (2026-10-30)
> ⚠️ Full web specs: Storybook `components-fileupload` (priority 1 source). This spec consolidates the ZH content.

---

## Overview

File import component. Available on Web and Android. iOS not available.

---

## Anatomy

Sub-components:
- A — Button (trigger)
- B — Dropzone (drop area)
- C — Preview file (preview of the imported file)

---

## Types & Variants

- Default button
- Dropzone + preview
- Custom photo
- Custom accepted files

---

## Sizes

| Button size | Note |
|---|---|
| `sm` | Not available on mobile/App |
| `md` | — |
| `lg` | — |

### Padding
- Dropzone: 16px (lg)
- Items: 8px (md)

### Shapes
- Rounded corners

---

## States

Not documented in ZH.

---

## Accessibility

- FormField wrapper recommended
- Errors must be displayed as text
- Per-file progress is the responsibility of the Feature Team (FT)

---

## Usage

### When to use
- Upload of documents, images or files
- Flows with file selection and preview

### When NOT to use
- iOS → not available

---

## Platforms

| Platform | Status | Note |
|---|---|---|
| Web | ✅ | Storybook `components-fileupload` |
| Android | ✅ | `spark-android/components/fileupload/` |
| iOS | ❌ | Not available |

---

## Sources

| Source | Type | Date | Confidence |
|---|---|---|---|
| Zeroheight page 7640801 | ZH documentation | 2026-10-30 | HIGH |
