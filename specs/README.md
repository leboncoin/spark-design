# Spark specs

> [!IMPORTANT]
> DSDS is the source of truth for the rules. The files in [`dsds/`](../dsds) hold the rules. The code and the [`leboncoin/spark-tokens`](https://github.com/leboncoin/spark-tokens) repository hold the values. The files in `specs/` are input. They stay until each spec is moved into DSDS. A new component gets a DSDS entry only, with no spec file.

The Markdown specs in this folder are the designer drafts (status `zh-draft`). Each one is moved into a DSDS entry, then deleted. The steps are in the checklist "Move a spec into DSDS" in [`dsds/README.md`](../dsds/README.md).

When a spec and a DSDS entry disagree, read the sources in the order that [`dsds/README.md`](../dsds/README.md) gives. The code wins over a spec.

## State of each spec

State values:

- **Covered**: a DSDS entry exists for the same topic. The spec is not deleted yet, because the migration checklist has not run on it.
- **Partial**: an entry exists, but it covers only a part of the spec.
- **No entry**: no DSDS entry exists. Keep the spec.

The date is the day that the mapping was checked against `dsds/`.

### Components

| Spec | DSDS id | State | Date |
| --- | --- | --- | --- |
| [`accordion`](components/accordion.md) | [`accordion`](../dsds/components/accordion.dsds.yaml) | Covered | 2026-12-17 |
| [`alert-dialog`](components/alert-dialog.md) | [`alert-dialog`](../dsds/components/alert-dialog.dsds.yaml) | Covered | 2026-12-17 |
| [`avatar`](components/avatar.md) | [`avatar`](../dsds/components/avatar.dsds.yaml) | Covered | 2026-12-17 |
| [`badge`](components/badge.md) | [`badge`](../dsds/components/badge.dsds.yaml) | Covered | 2026-12-17 |
| [`bottom-sheet`](components/bottom-sheet.md) | [`bottom-sheet`](../dsds/components/bottom-sheet.dsds.yaml) | Covered | 2026-12-17 |
| [`breadcrumb`](components/breadcrumb.md) | [`breadcrumb`](../dsds/components/breadcrumb.dsds.yaml) | Covered | 2026-12-17 |
| [`button`](components/button.md) | [`button`](../dsds/components/button.dsds.yaml) | Covered | 2026-12-17 |
| [`card`](components/card.md) | [`card`](../dsds/components/card.dsds.yaml) | Covered | 2026-12-17 |
| [`carousel`](components/carousel.md) | [`carousel`](../dsds/components/carousel.dsds.yaml) | Covered | 2026-12-17 |
| [`checkbox`](components/checkbox.md) | [`checkbox`](../dsds/components/checkbox.dsds.yaml) | Covered | 2026-12-17 |
| [`chip`](components/chip.md) | [`chip`](../dsds/components/chip.dsds.yaml) | Covered | 2026-12-17 |
| [`circular-meter`](components/circular-meter.md) | [`circular-meter`](../dsds/components/circular-meter.dsds.yaml) | Covered | 2026-12-17 |
| [`combobox`](components/combobox.md) | [`combobox`](../dsds/components/combobox.dsds.yaml) | Covered | 2026-12-17 |
| [`divider`](components/divider.md) | [`divider`](../dsds/components/divider.dsds.yaml) | Covered | 2026-12-17 |
| [`dots-indicator`](components/dots-indicator.md) | [`dots-indicator`](../dsds/components/dots-indicator.dsds.yaml) | Covered | 2026-12-17 |
| [`drawer`](components/drawer.md) | [`drawer`](../dsds/components/drawer.dsds.yaml) | Covered | 2026-12-17 |
| [`dropdown`](components/dropdown.md) | [`dropdown`](../dsds/components/dropdown.dsds.yaml) | Covered | 2026-12-17 |
| [`file-upload`](components/file-upload.md) | [`file-upload`](../dsds/components/file-upload.dsds.yaml) | Covered | 2026-12-17 |
| [`form-field`](components/form-field.md) | [`form-field`](../dsds/components/form-field.dsds.yaml) | Covered | 2026-12-17 |
| [`icon-button`](components/icon-button.md) | [`icon-button`](../dsds/components/icon-button.dsds.yaml) | Covered | 2026-12-17 |
| [`icon`](components/icon.md) | [`icon`](../dsds/components/icon.dsds.yaml) | Covered | 2026-12-17 |
| [`image`](components/image.md) | [`image`](../dsds/components/image.dsds.yaml) | Covered | 2026-12-17 |
| [`input-otp`](components/input-otp.md) | [`input-otp`](../dsds/components/input-otp.dsds.yaml) | Covered | 2026-12-17 |
| [`input`](components/input.md) | [`input`](../dsds/components/input.dsds.yaml) | Covered | 2026-12-17 |
| [`label`](components/label.md) | [`label`](../dsds/components/label.dsds.yaml) | Covered | 2026-12-17 |
| [`menu`](components/menu.md) | [`menu`](../dsds/components/menu.dsds.yaml) | Covered | 2026-12-17 |
| [`meter`](components/meter.md) | [`meter`](../dsds/components/meter.dsds.yaml) | Covered | 2026-12-17 |
| [`modal-dialog`](components/modal-dialog.md) | [`dialog`](../dsds/components/dialog.dsds.yaml) | Covered | 2026-12-17 |
| [`pagination`](components/pagination.md) | [`pagination`](../dsds/components/pagination.dsds.yaml) | Covered | 2026-12-17 |
| [`popover`](components/popover.md) | [`popover`](../dsds/components/popover.dsds.yaml) | Covered | 2026-12-17 |
| [`progress-bar`](components/progress-bar.md) | [`progress`](../dsds/components/progress.dsds.yaml) | Covered | 2026-12-17 |
| [`progress-tracker`](components/progress-tracker.md) | [`progress-tracker`](../dsds/components/progress-tracker.dsds.yaml) | Covered | 2026-12-17 |
| [`radio-button`](components/radio-button.md) | [`radio-group`](../dsds/components/radio-group.dsds.yaml) | Covered | 2026-12-17 |
| [`rating`](components/rating.md) | [`rating-display`](../dsds/components/rating-display.dsds.yaml), [`rating-input`](../dsds/components/rating-input.dsds.yaml) | Covered | 2026-12-18 |
| [`scrolling-list`](components/scrolling-list.md) | [`scrolling-list`](../dsds/components/scrolling-list.dsds.yaml) | Covered | 2026-12-17 |
| [`segmented-control`](components/segmented-control.md) | [`segmented-control`](../dsds/components/segmented-control.dsds.yaml) | Covered | 2026-12-17 |
| [`segmented-gauge`](components/segmented-gauge.md) | [`segmented-gauge`](../dsds/components/segmented-gauge.dsds.yaml) | Covered | 2026-12-17 |
| [`select`](components/select.md) | [`select`](../dsds/components/select.dsds.yaml) | Covered | 2026-12-17 |
| [`skeleton`](components/skeleton.md) | [`skeleton`](../dsds/components/skeleton.dsds.yaml) | Covered | 2026-12-17 |
| [`slider`](components/slider.md) | [`slider`](../dsds/components/slider.dsds.yaml) | Covered | 2026-12-17 |
| [`spinner`](components/spinner.md) | [`spinner`](../dsds/components/spinner.dsds.yaml) | Covered | 2026-12-17 |
| [`stepper`](components/stepper.md) | [`stepper`](../dsds/components/stepper.dsds.yaml) | Covered | 2026-12-17 |
| [`switch`](components/switch.md) | [`switch`](../dsds/components/switch.dsds.yaml) | Covered | 2026-12-17 |
| [`tab`](components/tab.md) | [`tabs`](../dsds/components/tabs.dsds.yaml), [`tabs-list`](../dsds/components/tabs-list.dsds.yaml), [`tabs-trigger`](../dsds/components/tabs-trigger.dsds.yaml) | Covered | 2026-12-17 |
| [`table`](components/table.md) | [`table`](../dsds/components/table.dsds.yaml) | Covered | 2026-12-17 |
| [`tag`](components/tag.md) | [`tag`](../dsds/components/tag.dsds.yaml) | Covered | 2026-12-17 |
| [`text-area`](components/text-area.md) | [`textarea`](../dsds/components/textarea.dsds.yaml) | Covered | 2026-12-17 |
| [`textlink`](components/textlink.md) | [`text-link`](../dsds/components/text-link.dsds.yaml) | Covered | 2026-12-17 |
| [`toast-snackbar`](components/toast-snackbar.md) | [`toast`](../dsds/components/toast.dsds.yaml) | Covered | 2026-12-17 |

### Foundations

| Spec | DSDS id | State | Date |
| --- | --- | --- | --- |
| [`border`](foundations/border.md) | [`border`](../dsds/foundations/border.dsds.yaml) | Covered | 2026-12-17 |
| [`breakpoints`](foundations/breakpoints.md) | [`breakpoints`](../dsds/foundations/breakpoints.dsds.yaml) | Covered | 2026-12-18 |
| [`color`](foundations/color.md) | [`color`](../dsds/foundations/color.dsds.yaml) | Covered | 2026-12-17 |
| [`dim`](foundations/dim.md) | [`opacity`](../dsds/foundations/opacity.dsds.yaml), [`tokens/opacity.dim-3`](../dsds/tokens/opacity.dim-3.dsds.yaml) | Covered | 2026-12-17 |
| [`motion`](foundations/motion.md) | [`motion`](../dsds/foundations/motion.dsds.yaml) | Covered | 2026-12-17 |
| [`radius`](foundations/radius.md) | [`radius`](../dsds/foundations/radius.dsds.yaml) | Covered | 2026-12-17 |
| [`shadow`](foundations/shadow.md) | [`shadow`](../dsds/foundations/shadow.dsds.yaml) | Covered | 2026-12-17 |
| [`spacing`](foundations/spacing.md) | [`spacing`](../dsds/foundations/spacing.dsds.yaml) | Covered | 2026-12-17 |
| [`typography`](foundations/typography.md) | [`typography`](../dsds/foundations/typography.dsds.yaml) | Covered | 2026-12-17 |
| [`z-index`](foundations/z-index.md) | [`z-index`](../dsds/foundations/z-index.dsds.yaml) | Covered | 2026-12-17 |

## Other folders

[`decision-tree/`](decision-tree) holds the decision trees and their build tools. This table does not cover it.
