# Spark Design System — Specifications

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".art/spark-logo-dark.svg">
    <img alt="Spark Design System logo" src=".art/spark-logo-light.svg">
  </picture>
</p>

**Spark** is the [Leboncoin](https://www.leboncoin.fr/)'s _Design System_.

This repository holds the **specifications and usage guidelines** of Spark. It is the single source of truth for components, design tokens and patterns: anatomy, variants, states, behavior, accessibility and best practices.

It gives designers and developers on every platform (**iOS**, **Android**, **Web**) one shared reference.

## 📚 Contents

| Folder | Description |
|---|---|
| [`specs/foundations`](specs/foundations/README.md) | Design foundations (color, typography, spacing, radius, …) |
| [`specs/components`](specs/components/README.md) | Component specifications (anatomy, variants, states, behavior, accessibility) |
| [`specs/decision-tree`](specs/decision-tree) | Answer a few questions to find the right component to use ([Web](specs/decision-tree/web/decision-tree-web.md), [iOS](specs/decision-tree/ios/decision-tree-ios.md), [Android](specs/decision-tree/android/decision-tree-android.md)) |
| [`dsds`](dsds/README.md) | The Spark documentation as YAML documents in the [Design System Doc Spec](https://designsystemdocspec.org) format, with a generator for an HTML site |

## 🎨 Foundations

|   |   |   |   |
|---|---|---|---|
| [Border](specs/foundations/border.md) | [Breakpoints](specs/foundations/breakpoints.md) | [Color](specs/foundations/color.md) | [Dim](specs/foundations/dim.md) |
| [Motion](specs/foundations/motion.md) | [Radius](specs/foundations/radius.md) | [Shadow](specs/foundations/shadow.md) | [Spacing](specs/foundations/spacing.md) |
| [Typography](specs/foundations/typography.md) | [Z Index](specs/foundations/z-index.md) |  |  |

## 🧩 Components

|   |   |   |   |
|---|---|---|---|
| [Accordion](specs/components/accordion.md) | [Alert Dialog](specs/components/alert-dialog.md) | [Avatar](specs/components/avatar.md) | [Badge](specs/components/badge.md) |
| [Bottom Sheet](specs/components/bottom-sheet.md) | [Breadcrumb](specs/components/breadcrumb.md) | [Button](specs/components/button.md) | [Card](specs/components/card.md) |
| [Carousel](specs/components/carousel.md) | [Checkbox](specs/components/checkbox.md) | [Chip](specs/components/chip.md) | [Circular Meter](specs/components/circular-meter.md) |
| [Combobox](specs/components/combobox.md) | [Divider](specs/components/divider.md) | [Dots Indicator](specs/components/dots-indicator.md) | [Drawer](specs/components/drawer.md) |
| [Dropdown](specs/components/dropdown.md) | [File Upload](specs/components/file-upload.md) | [Form Field](specs/components/form-field.md) | [Icon](specs/components/icon.md) |
| [Icon Button](specs/components/icon-button.md) | [Image](specs/components/image.md) | [Input](specs/components/input.md) | [Input OTP](specs/components/input-otp.md) |
| [Label](specs/components/label.md) | [Menu](specs/components/menu.md) | [Meter](specs/components/meter.md) | [Modal Dialog](specs/components/modal-dialog.md) |
| [Pagination](specs/components/pagination.md) | [Popover](specs/components/popover.md) | [Progress Bar](specs/components/progress-bar.md) | [Progress Tracker](specs/components/progress-tracker.md) |
| [Radio Button](specs/components/radio-button.md) | [Rating](specs/components/rating.md) | [Scrolling List](specs/components/scrolling-list.md) | [Segmented Control](specs/components/segmented-control.md) |
| [Segmented Gauge](specs/components/segmented-gauge.md) | [Select](specs/components/select.md) | [Skeleton](specs/components/skeleton.md) | [Slider](specs/components/slider.md) |
| [Spinner](specs/components/spinner.md) | [Stepper](specs/components/stepper.md) | [Switch](specs/components/switch.md) | [Tab](specs/components/tab.md) |
| [Table](specs/components/table.md) | [Tag](specs/components/tag.md) | [Text Area](specs/components/text-area.md) | [Text Link](specs/components/textlink.md) |
| [Toast / Snackbar](specs/components/toast-snackbar.md) |  |  |  |

## 🧭 Decision tree

Not sure which component to use? Follow the decision tree: [Web](specs/decision-tree/web/decision-tree-web.md) · [iOS](specs/decision-tree/ios/decision-tree-ios.md) · [Android](specs/decision-tree/android/decision-tree-android.md).

<p align="center">
  <img alt="Spark components decision tree" src="specs/decision-tree/web/assets/decision-tree-web.png" width="600">
</p>

## 📄 DSDS documents

The [`dsds`](dsds) folder holds the Spark documentation in the [Design System Doc Spec](https://designsystemdocspec.org) (DSDS) format, version 0.25.1. These are YAML files that people and agents can read. The text is in French. [`dsds/README.md`](dsds/README.md) explains how the files are organised and written.

To read them as a website, you need [Node.js](https://nodejs.org) 24.2 or later:

```sh
npm install
npm run dsds:html
```

The generator writes a static site to `dist/dsds` (ignored by Git). Open `dist/dsds/index.html` in a browser, or serve the folder, for example with `npx serve dist/dsds`. Add `-- --strict` to the build command to fail when a document has a problem.

The DSDS documents are the intended source of truth for the Spark rules. The Markdown specs in `specs/` stay until each one is moved into a DSDS document. The decision trees stay in `specs/decision-tree`, and the DSDS entry [`decision-tree`](dsds/decisions/decision-tree.dsds.yaml) points at them and shows their diagrams.

Before you open a pull request, run `npm run check`. It validates the documents in strict mode, checks their format, runs the advisory lint, runs the generator tests and builds the site. `npm run format` fixes the field order. The same check runs in GitHub Actions.

## 📱 Implementations

| Platform | Repository |
|---|---|
| iOS (SwiftUI & UIKit) | [leboncoin/spark-ios](https://github.com/leboncoin/spark-ios) |
| Android (Jetpack Compose) | [leboncoin/spark-android](https://github.com/leboncoin/spark-android) |
| Web (React) | [leboncoin/spark-web](https://github.com/leboncoin/spark-web) |

### Tokens & Icons

Design tokens and icons are managed in [leboncoin/spark-tokens](https://github.com/leboncoin/spark-tokens).

## 🤝 Contributing

- Never invent a value, behavior or rule that is not backed by a verified source.
- Reference design tokens instead of copying their values.
- Cite the source of each verified statement.
- Figma reflects the observed state only — it is never the source of truth for values.

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
