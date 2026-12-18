# Spark Design System: documentation

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".art/spark-logo-dark.svg">
    <img alt="Spark Design System logo" src=".art/spark-logo-light.svg">
  </picture>
</p>

**Spark** is the [Leboncoin](https://www.leboncoin.fr/)'s _Design System_.

This repository holds the documentation of Spark: components, design tokens and patterns, with their anatomy, variants, states, behaviour, accessibility and best practices. It gives designers and developers on every platform (**iOS**, **Android**, **Web**) one shared reference.

The Design System Doc Spec (DSDS) files in [`dsds/`](dsds) are the source of truth for the rules. The code and [`leboncoin/spark-tokens`](https://github.com/leboncoin/spark-tokens) hold the values. The folder [`specs/`](specs) holds the decision trees.

## 🚀 Quick start

You need [Node.js](https://nodejs.org) 24.2 or later and [`nvm`](https://github.com/nvm-sh/nvm).

```sh
git clone https://github.com/leboncoin/spark-design.git
cd spark-design
nvm use
npm ci
npm run check
```

Then open `dist/dsds/index.html` in a browser. A green run ends with a line that contains `0 problème`. [`dsds/README.md`](dsds/README.md#check-the-documents) lists the steps of `npm run check`.

If `node -v` shows a version below 24.2, run `nvm install`. The generator uses `import.meta.main`. On Node 22.18 to 24.1 it exits with code 2 and names the version. On an older Node it stops with a Node error. `npm ci` installs the versions in `package-lock.json`. The site goes to `dist/dsds`, which Git ignores.

## 📚 Contents

| Folder | Description |
|---|---|
| [`dsds`](dsds/README.md) | The Spark rules as YAML documents in the [Design System Doc Spec](https://designsystemdocspec.org) format. Their text is in French. |
| [`specs/decision-tree`](specs/decision-tree/README.md) | Generated decision trees that help to find the right component ([Web](specs/decision-tree/web/decision-tree-web.md), [iOS](specs/decision-tree/ios/decision-tree-ios.md), [Android](specs/decision-tree/android/decision-tree-android.md)). The DSDS entry [`decision-tree`](dsds/decisions/decision-tree.dsds.yaml) shows them. |
| [`script`](script) | The generator of the HTML site, its tests, and the build of the decision trees. |
| [`.claude/skills`](.claude/skills) | Three skills for Claude Code: `spark-component-add`, `spark-component-asset-add` and `spark-decision-tree-update`. |
| [`.github/workflows`](.github/workflows) | The CI that runs `npm run check`. |
| [`.art`](.art) | The logos. |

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

- Add an entry: [`dsds/README.md#add-an-entry`](dsds/README.md#add-an-entry).
- Write a rule: [`dsds/README.md#write-a-rule`](dsds/README.md#write-a-rule).
- Record a conflict between sources: [`dsds/README.md#record-a-conflict`](dsds/README.md#record-a-conflict).
- Change a decision tree: [`specs/decision-tree/README.md`](specs/decision-tree/README.md). The skill `spark-decision-tree-update` is an optional shortcut.

A change travels in four steps:

1. Write Conventional Commits, for example `docs(dsds): add the rating input entry`.
2. Record a source conflict in [`dsds/spark.dsds.yaml`](dsds/spark.dsds.yaml).
3. Run `npm run check`. It also runs in GitHub Actions.
4. Open a pull request to `main`. The [template](.github/PULL_REQUEST_TEMPLATE.md) asks for your sources.

Keep to these rules:

- Never invent a value, behaviour or rule that is not backed by a verified source.
- Reference design tokens instead of copying their values.
- Cite the source of each verified statement.
- Figma reflects the observed state only. It is never the source of truth for values.

## Licence

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
