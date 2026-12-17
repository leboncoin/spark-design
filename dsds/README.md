# DSDS: the Spark documentation in Design System Doc Spec

DSDS means Design System Doc Spec. It is a YAML format that documents a design system as entries (system, components, tokens, themes) and sections (rules, definitions, steps, examples). People and agents can read it ([designsystemdocspec.org](https://designsystemdocspec.org), version 0.25.1, a draft).

Each rule has a level (`must`, `should`, `may`, `should-not`, `must-not`), an audience (`for: all`, `human` or `agent`) and, when possible, a check (`checks`). The format points to the source of a fact and does not copy it. A token has a `source` and no value. A component has a `source` and `specs`, and no table of props.

The files describe Spark only: what Spark requires of a screen, with the source of each rule. The text of the documents is in French.

## Where to read

| Path | Content |
| --- | --- |
| `spark.dsds.yaml` | The base document: the Spark system, its sources and their state, the conflicts between sources, the availability per platform, the shared accessibility and platform rules, and the list of the other files. |
| `components/` | One entry per component and per component part (Tabs, Card, Chip, InputGroup): when to use it, how, anatomy, examples, the iOS and Android equivalents, the link to Figma. |
| `decisions/` | The four Spark decision pages: actions, overlays, loading, inputs (with the names per platform), and `decision-tree`, which points at the full trees in [`specs/decision-tree`](../specs/decision-tree) and shows their diagrams. |
| `accessibility/` | The accessibility principles, forms (required fields, label, errors), colours (contrast) and content (buttons, images, links, gestures). |
| `governance/` | Flexibility (do not style a component with a class name), the source of truth, what is outside Spark (themes, icons, native components), the Spark specs and the Visual guideline. |
| `foundations/` | The token families: colours, typography, spacing and `sz` sizes, radius, borders, shadows, opacities, layering, motion. |
| `tokens/` | The tokens that have their own rule: `basic` and `danger` (deprecated), `support`, `error`, `on-accent-container` (frozen), `dim-3`. |
| `themes/lbc-light.dsds.yaml` | The leboncoin light theme and where it differs from Figma. |
| `ecosystem/` | The Figma libraries of the Spark ecosystem, and the ones not to use. |

The base document lists the other files with `rel: file` links. Keep the file names unchanged so that those links keep working.

## Sources

The documents rely on these sources, in this order: Storybook and the Spark iOS and Android code, then zeroheight, then the Spark designer specs (Markdown, status `zh-draft`, see [`specs/`](../specs)), then Figma. When a designer spec contradicts the code, the code wins and the conflict is written in `spark.dsds.yaml`.

## How the files are written

- **The `source` of a component holds its equivalent per platform.** Each iOS or Android `source` names the equivalent and says whether the match is exact or approximate. Do not repeat that name in a rule.
- **A shared rule holds the absence from a platform.** `shared-platform#absent-ios` and `shared-platform#absent-android` in the base document have a `programmatic` check that points to the inventory of that platform (`Package.swift` of Spark iOS, `Components.kt` of Spark Android). A component that is missing on a platform links to the rule with `same-as`, in a section named `Disponibilité par plateforme` (`tags: [platform]`).
- **`$extensions`, namespace `com.figma`.** Each component points to its component in the Spark Design System Figma file (`nodeId`, `componentSetKey`) and to its page in the Spark Component Specs file.
- **`<dsds:id>` links** connect rules to each other. A rule that several components share (`shared-a11y`, `shared-platform`) is written once and reused with `same-as`.
- **A `manual` check** means that a person reads and decides: the design review.

## Write a rule

- For a component or a token, add a rule to `sections`. Give it a `level` and a `statement` in French. For a `must` or a `must-not`, add a `checks`: `programmatic` when a Spark source verifies it, otherwise `manual`.
- For a rule that several components share, write it in `shared` of the base document, and add a `same-as` in each component.
- Never write a value that Spark already holds. Point to it with `source` or `specs`.
- A new rule cites its source (Storybook, zeroheight, Context7, Figma). A rule without a source does not enter.

## Check the documents

```sh
npm install
npm run check
```

`npm run check` runs these steps, which you can also run alone: `npm run validate` (the official validator, strict), `npm run format:check` (field order, `npm run format` fixes it), `npm run lint` (the advisory documentation rules), `npm test` and a strict build of the site.

## Read as HTML

`npm run dsds:html` writes a static site to `dist/dsds` (ignored by Git): one page per entry, an index per type and group, `dsds:` links as real links, the reverse relations ("used by") and an optional search. Open `dist/dsds/index.html` in a browser.

The generator is in [`script/dsds-html`](../script/dsds-html). It follows the processing rules of [designsystemdocspec.org/processing](https://designsystemdocspec.org/processing). Add `-- --strict` to exit with an error when a document has a problem. `npm test` runs its tests, including a build of these documents.

A Markdown image in a document shows in the site when its path is relative to the document, the file is a PNG, JPEG, GIF, WebP or SVG image of 5 Mo at most, and it is inside this repository. The image is copied to `assets/`. Any other image shows its alternative text, and the build reports it. An entry can also set `metadata.preview` with `kind: image` to show a figure above its sections.
