---
layer: components
status: zh-draft
created: 2026-10-29
updated: 2026-10-30
spec_version: v2.2
---

# Spark component specs

> **Status:** these specs are input to the DSDS documents in [`dsds/`](../../dsds), which hold the rules. The code and `leboncoin/spark-tokens` hold the values.
> See [`specs/README.md`](../README.md) for the state of each spec.

Overview and usage rules for Spark narrative component specs.

> **Content:** zh-draft. 49 components: 48 documented in D-07 (2026-10-30) and the IconButton pilot (partial).
> **Writing process:** earlier versions of this file required a D-05 WRITE authorization from the DS Owner. That process belongs to the design team. This repository does not enforce it, and the skills do not require it. A new component gets a DSDS entry and no spec file.

---

## Purpose

This directory contains the narrative specs of Spark components. They are a
**synthetic reading layer**: multi-source and structured. They are input to the
DSDS entries in [`dsds/components/`](../../dsds/components), and each one stays until it is moved.

They do not replace, merge or modify:
- `archive/migration/`: execution logs of the Component Intelligence audit (not in this repository)
- `decisions/component/`: formal DS Owner decisions, in JSON (not in this repository)
- the [`leboncoin/spark-tokens`](https://github.com/leboncoin/spark-tokens) repository, which holds the values

The DSDS entries hold the rules. A rule that a spec and an entry both state belongs in the entry.

---

## Sources used to write the specs

The order of the sources is in the "Sources" section of [`dsds/README.md`](../../dsds/README.md): Storybook and the Spark iOS and Android code, then zeroheight, then these specs, then Figma. When a spec contradicts the code, the code wins.

The specs were written from these sources, each for its own scope:

| Source | Scope |
|---|---|
| MCP Storybook | Web specs: props, variants, component behaviours |
| `github-spark-android` | Android implementation |
| `github-spark-ios` | iOS implementation |
| Figma Design System file | Components, variants, visuals |
| Figma Guideline file | Usage rules, do and do not |

Two kinds of information stay outside a spec:
- Token values come from the code and from `leboncoin/spark-tokens`.
  A spec references tokens by name and never reproduces their values.
- DS Owner decisions belong to the design team. A spec documents the outcome of a decision and does not replace it.

No value, prop, variant or behavior absent from these sources may appear
in a spec. If a piece of information is not verifiable → qualify it explicitly
(UNVERIFIED / NOT_VERIFIED / PARTIAL / UNKNOWN).

---

## Component inventory

> **D-06 catalog — 2026-10-30.** Sources consulted:
> - Storybook `mcp__storybook__docs-list` — 2026-10-30 — CONFIRMED
> - spark-android `mcp__github-spark-android__get_file_contents` `spark/…/components/` — 2026-10-30 — DIRECTORY_ONLY
> - spark-ios `mcp__github-spark-ios__get_file_contents` `Modules/Components/` — 2026-10-30 — DIRECTORY_ONLY
> - Figma DS session AI-READY-05 — 2026-10-29 — CANDIDATE (partial inventory)
> - Zeroheight `https://zeroheight.com/1186e1705/` — 49 component pages read via MCP Zeroheight (D-07, 2026-10-30) — CONFIRMED
>
> ⚠️ **The absence of a file in this directory ≠ absence of a Spark spec.**
> Zeroheight is the existing published documentation. Storybook (`docs-show`) is the complete web spec.
>
> **Levels:** CONFIRMED = verified · DIRECTORY_ONLY = directory, content not inspected · CANDIDATE = partial inventory · NOT_SEARCHED = not searched · ZH = Zeroheight page (content read via MCP Zeroheight)

### ACTIONS

| Component | Zeroheight | Storybook | Android | iOS | Spec PS |
|---|---|---|---|---|---|
| Button | [ZH 34b742](https://zeroheight.com/1186e1705/p/34b742-button) | `components-button` | `buttons/` DIRECTORY_ONLY | `Button/` DIRECTORY_ONLY | [button.md](button.md) |
| Chip | [ZH 05c91a](https://zeroheight.com/1186e1705/p/05c91a-chip) | `components-chip` | `chips/` DIRECTORY_ONLY | `Chip/` DIRECTORY_ONLY | [chip.md](chip.md) |
| Icon button | [ZH 2352e9](https://zeroheight.com/1186e1705/p/2352e9-icon-button) | `components-iconbutton` | `iconbuttons/` DIRECTORY_ONLY | NOT_SEARCHED ¹ | [icon-button.md](icon-button.md) ⚠️ partial + ZH enriched |
| TextLink | [ZH 75ed11](https://zeroheight.com/1186e1705/p/75ed11-textlink) | `components-textlink` | NOT_SEARCHED | `TextLink/` DIRECTORY_ONLY | [textlink.md](textlink.md) |

### INDICATORS

| Component | Zeroheight | Storybook | Android | iOS | Spec PS |
|---|---|---|---|---|---|
| Badge | [ZH 8711ec](https://zeroheight.com/1186e1705/p/8711ec-badge) | `components-badge` | `badge/` DIRECTORY_ONLY | `Badge/` DIRECTORY_ONLY | [badge.md](badge.md) |
| Circular meter | [ZH 35093b](https://zeroheight.com/1186e1705/p/35093b-circular-meter) | `components-circularmeter` | NOT_SEARCHED | `CircularMeter/` DIRECTORY_ONLY | [circular-meter.md](circular-meter.md) |
| Dots indicator | [ZH 481e53](https://zeroheight.com/1186e1705/p/481e53-dots-indicator) | NOT_SEARCHED ² | NOT_SEARCHED | NOT_SEARCHED | [dots-indicator.md](dots-indicator.md) |
| Label (web only) | [ZH 59f539](https://zeroheight.com/1186e1705/p/59f539-label) | `components-label` | N/A | N/A | [label.md](label.md) |
| Meter | [ZH 57e756](https://zeroheight.com/1186e1705/p/57e756-meter) | `components-meter` | `meter/` DIRECTORY_ONLY | NOT_SEARCHED | [meter.md](meter.md) |
| Progress bar | [ZH 89544a](https://zeroheight.com/1186e1705/p/89544a-progress-bar) | `components-progress` | `progressbar/` DIRECTORY_ONLY | `ProgressBar/` DIRECTORY_ONLY | [progress-bar.md](progress-bar.md) |
| Progress tracker | [ZH 549af2](https://zeroheight.com/1186e1705/p/549af2-progress-tracker) | `components-progresstracker` | NOT_SEARCHED ³ | `ProgressTracker/` DIRECTORY_ONLY | [progress-tracker.md](progress-tracker.md) |
| Segmented Gauge | [ZH 71a76b](https://zeroheight.com/1186e1705/p/71a76b-segmented-gauge) | `components-segmentedgauge` | `gauge/` DIRECTORY_ONLY ⁴ | `SegmentedGauge/` DIRECTORY_ONLY | [segmented-gauge.md](segmented-gauge.md) |
| Skeleton | [ZH 43dea8](https://zeroheight.com/1186e1705/p/43dea8-skeleton) | `components-skeleton` | `placeholder/` DIRECTORY_ONLY ⁵ | NOT_SEARCHED | [skeleton.md](skeleton.md) |
| Spinner | [ZH 7651da](https://zeroheight.com/1186e1705/p/7651da-spinner) | `components-spinner` | NOT_SEARCHED | `Spinner/` DIRECTORY_ONLY | [spinner.md](spinner.md) |
| Tag | [ZH 295e88](https://zeroheight.com/1186e1705/p/295e88-tag) | `components-tag` | `tags/` DIRECTORY_ONLY | `Tag/` DIRECTORY_ONLY | [tag.md](tag.md) |

### LAYOUT

| Component | Zeroheight | Storybook | Android | iOS | Spec PS |
|---|---|---|---|---|---|
| Accordion | [ZH 98b03d](https://zeroheight.com/1186e1705/p/98b03d-accordion) | `components-accordion` | NOT_SEARCHED | NOT_SEARCHED | [accordion.md](accordion.md) |
| Card | [ZH 51f428](https://zeroheight.com/1186e1705/p/51f428-card) | `components-card` | `card/` DIRECTORY_ONLY | `Card/` DIRECTORY_ONLY | [card.md](card.md) |
| Carousel | [ZH 96fc6b](https://zeroheight.com/1186e1705/p/96fc6b-carousel) | `components-carousel` | NOT_SEARCHED | NOT_SEARCHED | [carousel.md](carousel.md) |
| Divider | [ZH 867b47](https://zeroheight.com/1186e1705/p/867b47-divider) | `components-divider` | `divider/` DIRECTORY_ONLY | `Divider/` DIRECTORY_ONLY | [divider.md](divider.md) |
| Scrolling list | [ZH 215cff](https://zeroheight.com/1186e1705/p/215cff-scrolling-list) | `components-scrollinglist` | NOT_SEARCHED | NOT_SEARCHED | [scrolling-list.md](scrolling-list.md) |
| Table | [ZH 350b57](https://zeroheight.com/1186e1705/p/350b57-table) | `components-table` | NOT_SEARCHED | NOT_SEARCHED | [table.md](table.md) |

### VISUAL ASSETS

| Component | Zeroheight | Storybook | Android | iOS | Spec PS |
|---|---|---|---|---|---|
| Avatar | [ZH 8342f3](https://zeroheight.com/1186e1705/p/8342f3-avatar) | `components-avatar` | NOT_SEARCHED | `Avatar/` DIRECTORY_ONLY | [avatar.md](avatar.md) |
| Icon | [ZH 11373f](https://zeroheight.com/1186e1705/p/11373f-icon) | `components-icon` | `icons/` DIRECTORY_ONLY | `Icon/` DIRECTORY_ONLY | [icon.md](icon.md) |
| Image | [ZH 096e9f](https://zeroheight.com/1186e1705/p/096e9f-image) | NOT_SEARCHED ⁶ | `image/` DIRECTORY_ONLY | NOT_SEARCHED | [image.md](image.md) |

### NAVIGATION

| Component | Zeroheight | Storybook | Android | iOS | Spec PS |
|---|---|---|---|---|---|
| Breadcrumb | [ZH 7412aa](https://zeroheight.com/1186e1705/p/7412aa-breadcrumb) | `components-breadcrumb` | NOT_SEARCHED | NOT_SEARCHED | [breadcrumb.md](breadcrumb.md) |
| Menu | [ZH 799d00](https://zeroheight.com/1186e1705/p/799d00-menu) | `components-menu` | `menu/` DIRECTORY_ONLY ⁷ | NOT_SEARCHED | [menu.md](menu.md) |
| Pagination | [ZH 311949](https://zeroheight.com/1186e1705/p/311949-pagination) | `components-pagination` | NOT_SEARCHED | NOT_SEARCHED | [pagination.md](pagination.md) |
| Tab | [ZH 7461a4](https://zeroheight.com/1186e1705/p/7461a4-tab) | `components-tabs` | `tab/` DIRECTORY_ONLY | `Tab/` DIRECTORY_ONLY | [tab.md](tab.md) |

### OVERLAYS

| Component | Zeroheight | Storybook | Android | iOS | Spec PS |
|---|---|---|---|---|---|
| Alert Dialog | [ZH 991cc1](https://zeroheight.com/1186e1705/p/991cc1-alert-dialog) | `components-alertdialog` | `dialog/` DIRECTORY_ONLY ~ | NOT_SEARCHED | [alert-dialog.md](alert-dialog.md) |
| Bottom-sheet | [ZH 67d41e](https://zeroheight.com/1186e1705/p/67d41e-bottom-sheet) | NOT_SEARCHED ⁸ | `bottomsheet/` DIRECTORY_ONLY | `BottomSheet/` DIRECTORY_ONLY | [bottom-sheet.md](bottom-sheet.md) |
| Drawer (Web only) | [ZH 900abd](https://zeroheight.com/1186e1705/p/900abd-drawer) | `components-drawer` | `drawer/` DIRECTORY_ONLY | NOT_SEARCHED | [drawer.md](drawer.md) |
| Modal / Dialog | [ZH 2427e1](https://zeroheight.com/1186e1705/p/2427e1-modal-dialog) | `components-dialog` | `dialog/` DIRECTORY_ONLY ~ | NOT_SEARCHED | [modal-dialog.md](modal-dialog.md) |
| Popover | [ZH 88a08c](https://zeroheight.com/1186e1705/p/88a08c-popover) | `components-popover` | `popover/` DIRECTORY_ONLY | `Popover/` DIRECTORY_ONLY | [popover.md](popover.md) |
| Toast / Snackbar | [ZH 36d4af](https://zeroheight.com/1186e1705/p/36d4af-toast-snackbar) | `components-toast` | `snackbars/` DIRECTORY_ONLY | `Snackbar/` DIRECTORY_ONLY | [toast-snackbar.md](toast-snackbar.md) |

### DATA INPUTS

| Component | Zeroheight | Storybook | Android | iOS | Spec PS |
|---|---|---|---|---|---|
| Checkbox | [ZH 76f5a8](https://zeroheight.com/1186e1705/p/76f5a8-checkbox) | `components-checkbox` | `toggles/` DIRECTORY_ONLY ~ | `Checkbox/` DIRECTORY_ONLY | [checkbox.md](checkbox.md) |
| Combobox | [ZH 3564d6](https://zeroheight.com/1186e1705/p/3564d6-combobox) | `components-combobox` | NOT_SEARCHED | NOT_SEARCHED | [combobox.md](combobox.md) |
| Dropdown | [ZH 323b83](https://zeroheight.com/1186e1705/p/323b83-dropdown) | `components-dropdown` | `menu/` DIRECTORY_ONLY ~ | NOT_SEARCHED | [dropdown.md](dropdown.md) |
| FileUpload | [ZH 737568](https://zeroheight.com/1186e1705/p/737568-fileupload) | `components-fileupload` | `fileupload/` DIRECTORY_ONLY | `FileUpload/` DIRECTORY_ONLY | [file-upload.md](file-upload.md) |
| Form field | [ZH 423a01](https://zeroheight.com/1186e1705/p/423a01-form-field) | `components-formfield` | NOT_SEARCHED | `FormField/` DIRECTORY_ONLY | [form-field.md](form-field.md) |
| Input / Text-field | [ZH 773c60](https://zeroheight.com/1186e1705/p/773c60-input-text-field) | `components-input` | `textfields/` DIRECTORY_ONLY ~ | `TextInput/` DIRECTORY_ONLY | [input.md](input.md) |
| Input OTP | [ZH 843453](https://zeroheight.com/1186e1705/p/843453-input-otp) | `components-inputotp` | NOT_SEARCHED | `InputOTP/` DIRECTORY_ONLY | [input-otp.md](input-otp.md) |
| Radio Button | [ZH 98058f](https://zeroheight.com/1186e1705/p/98058f-radio-button) | `components-radiogroup` | `toggles/` DIRECTORY_ONLY ~ | `RadioButton/` DIRECTORY_ONLY | [radio-button.md](radio-button.md) |
| Rating | [ZH 63e136](https://zeroheight.com/1186e1705/p/63e136-rating) | `components-rating` | `rating/` DIRECTORY_ONLY | `Rating/` DIRECTORY_ONLY | [rating.md](rating.md) |
| Segmented Control | [ZH 049d6e](https://zeroheight.com/1186e1705/p/049d6e-segmented-control) | `components-segmentedcontrol` | `segmentedcontrol/` DIRECTORY_ONLY | `SegmentedControl/` DIRECTORY_ONLY | [segmented-control.md](segmented-control.md) |
| Select (web only) | [ZH 85c535](https://zeroheight.com/1186e1705/p/85c535-select) | `components-select` | NOT_SEARCHED | NOT_SEARCHED | [select.md](select.md) |
| Slider | [ZH 25cceb](https://zeroheight.com/1186e1705/p/25cceb-slider) | `components-slider` | `slider/` DIRECTORY_ONLY | `Slider/` DIRECTORY_ONLY | [slider.md](slider.md) |
| Stepper | [ZH 95f37c](https://zeroheight.com/1186e1705/p/95f37c-stepper) | `components-stepper` | `stepper/` DIRECTORY_ONLY ⁹ | `Stepper/` DIRECTORY_ONLY | [stepper.md](stepper.md) |
| Switch / Toggle | [ZH 58a2c6](https://zeroheight.com/1186e1705/p/58a2c6-switch-toggle) | `components-switch` | `toggles/` DIRECTORY_ONLY ~ | `Switch/` DIRECTORY_ONLY | [switch.md](switch.md) |
| Text-Area / Text-View | [ZH 365c2e](https://zeroheight.com/1186e1705/p/365c2e-text-area) | `components-textarea` | `textfields/` DIRECTORY_ONLY ~ | NOT_SEARCHED | [text-area.md](text-area.md) |

### Storybook components without an identified Zeroheight page

| Component | Storybook | Android | iOS | Note |
|---|---|---|---|---|
| CheckboxGroup | `components-checkboxgroup` | `toggles/` ~ | NOT_SEARCHED | Composite — included in Checkbox (ZH)? |
| Collapsible | `components-collapsible` | NOT_SEARCHED | NOT_SEARCHED | Web primitive |
| InputGroup | `components-inputgroup` | NOT_SEARCHED | NOT_SEARCHED | Composition wrapper — web |
| RatingDisplay | `components-ratingdisplay` | `rating/` ~ | `Rating/` ~ | Component distinct from Rating on web |

### Web utilities (no individual spec planned)

| Component | Storybook | Note |
|---|---|---|
| Kbd | `components-kbd` | Keyboard key display — web |
| LinkBox | `components-linkbox` | Semantic link composition — web |
| Portal | `components-portal` | DOM utility — web |
| Slot | `components-slot` | Polymorphic composition — web |
| TextareaGroup | `components-textareagroup` | Composition wrapper — web |
| ToggleGroup | `components-togglegroup` | Toggle buttons group — web |
| VisuallyHidden | `components-visuallyhidden` | Accessibility — web |

### Native Android components without a confirmed Storybook/Zeroheight equivalent

| Android directory | Probable identity | Note |
|---|---|---|
| `appbar/` | AppBar | Native Android pattern — absent from Storybook and Zeroheight |
| `list/` | SparkList / ListItem | Possible Scrolling list equivalent — to be verified |
| `navigation/` | NavigationBar | Native Android pattern |
| `scaffold/` | Scaffold | Native Android pattern |

---

### Footnotes

¹ iOS: no `IconButton` directory in `Modules/Components/` — implemented via `SparkButton` icon-only mode (documented in `icon-button.md`).
² Storybook: `IconCheck` listed under `components-icons` — no `Dots indicator` entry in the web catalog.
³ Android `progress/` — ProgressTracker or circular/indeterminate progress? Role not verified.
⁴ Android `gauge/` — probably SegmentedGauge — ambiguous directory name.
⁵ Android `placeholder/` — code name for Skeleton.
⁶ Storybook has no `Image` component in the web catalog.
⁷ Android `menu/` — may contain Menu and Dropdown.
⁸ Storybook: `Drawer` may cover bottom sheets on web. Distinct components in Zeroheight and Figma DS.
⁹ Android `stepper/` — numeric Stepper (input) or ProgressTracker-style? To be verified.
~ = same directory for several components.

> Zeroheight URLs built from UIDs extracted from the navigation HTML (`window.STYLEGUIDE` — 2026-10-30).
> Format: `https://zeroheight.com/{viewUrl}/p/{uid}-{slug}`. UIDs verified; slugs approximate.
> Styleguide ID: 100904 · View URL: 1186e1705
> Content of the 49 pages read via MCP Zeroheight in D-07 (2026-10-30).

---

## Provenance rules

Any information in a spec must indicate:
- its **source** (local file, MCP, Figma, pilot)
- its **verification date**
- its **confidence level** (CONFIRMED / HIGH / MEDIUM / LOW / UNKNOWN)

Mandatory distinction between:
- observations from a historical pilot (pilot date)
- direct readings in session (reading date)
- sources not re-read in session (mention "not re-read in session X")
- spec writing date

Never implicitly raise the confidence level of historical information
by omitting its original verification date.

---

## Relations to foundations

Component specs **reference** foundation specs, without duplicating values.

The `foundation_dependencies` frontmatter field must only contain dependencies
**formally established** in the sources consulted (confirmed token binding,
explicit reference in the source code or the DS Owner decision).

Conceptual, potential or unverified relations are documented in the
body of the spec, in a **Related Foundations** section, with their explicit
qualification and the list of missing verifications.

---

## Handling questions and decisions

**Detecting an open question:**
Any new question identified while writing a spec is flagged as
OPEN or UNVERIFIED in the spec, with its source and date, then submitted to the DS Owner.
The `archive/migration/` pilots and the `decisions/component/` decisions are not
modified without separate authorization.

**Creating or modifying a DS Owner decision:**
Any new question requiring a formal decision must be submitted to the DS Owner.
Creating or modifying a `decisions/component/` file requires an explicit and separate
authorization from the DS Owner.
Specs document the outcome of existing decisions — they do not create them.

**Existing decisions:**
The `DECIDED`, `DEFERRED`, `CLOSED_ACCEPTED`, `OPEN` statuses are defined
in `decisions/component/` — untouchable without DS Owner authorization.

---

## Consumption by skills

The specs in this directory are accessible for explicit reading by skills
(via the Read tool, relative path). No automatic consumption is configured.
No skill modification is required or authorized to access these specs.

---

## Contribution rules

- The D-05 WRITE authorization and the DS Owner role belong to the design team. This repository does not enforce them, and the skills do not require them.
- Spec format: 9 sections in the defined order — see `icon-button.md` as the pilot reference.
- Never duplicate `tokens/` values in a spec.
- Never create a component, token or variant absent from the sources.
- Always cite the source, the date and the confidence level.
- Conceptual relations to foundations go in Related Foundations, not in frontmatter.
