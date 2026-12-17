# Spark Design System: documentation

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".art/spark-logo-dark.svg">
    <img alt="Spark Design System logo" src=".art/spark-logo-light.svg">
  </picture>
</p>

**Spark** is the [Leboncoin](https://www.leboncoin.fr/)'s _Design System_.

This repository holds the documentation of Spark: components, design tokens and patterns, with their anatomy, variants, states, behaviour, accessibility and best practices. It gives designers and developers on every platform (**iOS**, **Android**, **Web**) one shared reference.

The Design System Doc Spec (DSDS) files in [`dsds/`](dsds) are the source of truth for the rules. The code and [`leboncoin/spark-tokens`](https://github.com/leboncoin/spark-tokens) hold the values. The Markdown specs in `specs/` are input that stays until each one is moved into DSDS.

## 📚 Contents

| Folder | Description | Status |
|---|---|---|
| [`dsds`](dsds/README.md) | The Spark documentation as YAML documents in the [Design System Doc Spec](https://designsystemdocspec.org) format, with a generator for an HTML site | Rules in DSDS |
| [`specs/foundations`](specs/foundations/README.md) | Design foundations (colour, typography, spacing, radius, …) | Specs pending migration |
| [`specs/components`](specs/components/README.md) | Component specifications (anatomy, variants, states, behaviour, accessibility) | Specs pending migration |
| [`specs/decision-tree`](specs/decision-tree) | Answer a few questions to find the right component to use ([Web](specs/decision-tree/web/decision-tree-web.md), [iOS](specs/decision-tree/ios/decision-tree-ios.md), [Android](specs/decision-tree/android/decision-tree-android.md)) | Stays in `specs/`, shown by the DSDS entry [`decision-tree`](dsds/decisions/decision-tree.dsds.yaml) |

[`specs/README.md`](specs/README.md) lists each spec, its DSDS entry and its state.

## 📄 DSDS documents

The [`dsds`](dsds) folder holds the DSDS documents. They are YAML files that people and agents can read, and their text is in French. [`dsds/README.md`](dsds/README.md) explains how to read them, add an entry, write a rule and move a spec into DSDS.

To read them as a website, you need [Node.js](https://nodejs.org) 24.2 or later. Node runs the TypeScript generator directly, so an older version fails. The file [`.nvmrc`](.nvmrc) selects Node 24 for `nvm`.

```sh
npm ci
npm run dsds:html
```

Use `npm ci` on a fresh clone. It installs the versions in `package-lock.json` and leaves that file unchanged. The generator writes a static site to `dist/dsds` (ignored by Git). Open `dist/dsds/index.html` in a browser.

## 🧭 Decision tree

Not sure which component to use? Follow the decision tree: [Web](specs/decision-tree/web/decision-tree-web.md) · [iOS](specs/decision-tree/ios/decision-tree-ios.md) · [Android](specs/decision-tree/android/decision-tree-android.md).

<p align="center">
  <img alt="Spark components decision tree" src="specs/decision-tree/web/assets/decision-tree-web.png" width="600">
</p>

## 📱 Implementations

| Platform | Repository |
|---|---|
| iOS (SwiftUI & UIKit) | [leboncoin/spark-ios](https://github.com/leboncoin/spark-ios) |
| Android (Jetpack Compose) | [leboncoin/spark-android](https://github.com/leboncoin/spark-android) |
| Web (React) | [leboncoin/spark-web](https://github.com/leboncoin/spark-web) |

### Tokens & Icons

Design tokens and icons are managed in [leboncoin/spark-tokens](https://github.com/leboncoin/spark-tokens).

## 🤝 Contributing

- Edit the rules in [`dsds/`](dsds), not in `specs/`. A new component gets a DSDS entry and no spec file.
- Run `npm run check` before you open a pull request. It also runs in GitHub Actions, and [`dsds/README.md`](dsds/README.md) lists its steps and the paths that trigger it.
- Never invent a value, behaviour or rule that is not backed by a verified source.
- Reference design tokens instead of copying their values.
- Cite the source of each verified statement.
- Figma reflects the observed state only. It is never the source of truth for values.

## Licence

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
