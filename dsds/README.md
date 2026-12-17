# DSDS: the Spark documentation in Design System Doc Spec

DSDS means Design System Doc Spec. It is a YAML format that documents a design system as entries (system, components, tokens, themes) and sections (rules, definitions, steps, examples). People and agents can read it. The documents follow version 0.25.1 of the format, which `package.json` pins as `design-system-documentation-schema`. See [designsystemdocspec.org](https://designsystemdocspec.org).

Each rule has a level (`must`, `should`, `may`, `should-not`, `must-not`), an audience (`for: all`, `human` or `agent`) and, when possible, a check (`checks`). The format points to the source of a fact and does not copy it. A token has a `source` and no value. A component has a `source` and `specs`, and no table of props.

The files describe Spark only: what Spark requires of a screen, with the source of each rule. The text of the documents is in French.

## Words used here

- **Entry**: one thing that a document describes, with a `kind` (`component`, `token`, `theme`, `system` or `entry`) and an `id`. Most entries are one file. The base document also holds shared rules.
- **Section**: a block of an entry, with a `kind` such as `guidelines`, `definitions`, `steps` or `examples`.
- **Rule**: one item in `items` of a `guidelines` section. It has a `level` and, when it needs to be linked, an `id`.
- **Shared rule**: a rule written once, in `shared` of the base document, and reused by other entries with `same-as`.
- **Spec**: a Markdown file of the Spark designers in [`specs/`](../specs). Its state is in [`specs/README.md`](../specs/README.md). The `specs` field of an entry is a different thing: it points at the code that states the props and values.

## Where to read

| Path | Content |
| --- | --- |
| `spark.dsds.yaml` | The base document: the Spark system, its sources and their state, the conflicts between sources, the availability per platform, the shared accessibility and platform rules, and the list of the other files. |
| `components/` | One entry per component and per component part (Tabs, Card, Chip, InputGroup): when to use it, how, anatomy, examples, the iOS and Android equivalents, and the Figma links when the component has them. |
| `decisions/` | The four Spark decision pages: actions, overlays, loading, inputs (with the names per platform), and `decision-tree`, which points at the full trees in [`specs/decision-tree`](../specs/decision-tree) and shows their diagrams. |
| `accessibility/` | The accessibility principles, forms (required fields, label, errors), colours (contrast) and content (buttons, images, links, gestures). |
| `governance/` | Flexibility (do not style a component with a class name), the source of truth, what is outside Spark (themes, icons, native components), the "Specs Spark" and Visual guideline pages of zeroheight. |
| `foundations/` | The token families: colours, typography, spacing and `sz` sizes, radius, borders, shadows, opacities, layering, motion. |
| `tokens/` | The tokens that have their own rule: `basic` and `danger` (deprecated), `support`, `error`, `on-accent-container` (frozen), `dim-3`. |
| `themes/lbc-light.dsds.yaml` | The leboncoin light theme and where it differs from Figma. |
| `ecosystem/` | The Figma libraries of the Spark ecosystem, and the ones not to use. |

The base document lists the other files with `rel: file` links. Keep the file names unchanged so that those links keep working.

## Sources

The documents rely on these sources, in this order: the code (Storybook, and the Spark iOS and Android code), then zeroheight, then the designer specs (Markdown, status `zh-draft`, see [`specs/`](../specs)), then Figma. Figma shows the observed state only. When a source contradicts a higher one, the higher one wins and the conflict is written in `spark.dsds.yaml`.

DSDS holds the rules. The code and [`leboncoin/spark-tokens`](https://github.com/leboncoin/spark-tokens) hold the values. Context7 and the zeroheight MCP are tools to read a source, not sources.

## How the files are written

- **The `source` of a component holds its equivalent per platform.** Each iOS or Android `source` names the equivalent and says whether the match is exact or approximate. Do not repeat that name in a rule.
- **A shared rule holds the absence from a platform.** `shared-platform#absent-ios` and `shared-platform#absent-android` in the base document have a `programmatic` check that points to the inventory of that platform (`Package.swift` of Spark iOS, `Components.kt` of Spark Android). A component that is missing on a platform links to the rule with `same-as`, in a section named `Disponibilité par plateforme` (`tags: [platform]`).
- **`$extensions`, namespace `com.figma`.** Most components point to their component in the Spark Design System Figma file (`nodeId`, `componentSetKey`) and to their page in the Spark Component Specs file. Some component files have no such link, see [Add an entry](#add-an-entry).
- **`<dsds:id>` links** connect rules to each other. A rule that several components share (`shared-a11y`, `shared-platform`) is written once and reused with `same-as`.
- **A `manual` check** means that a person reads and decides: the design review.

## Add an entry

A new component gets a DSDS entry and no spec file.

1. Copy the file of a similar component, for example `cp dsds/components/badge.dsds.yaml dsds/components/<id>.dsds.yaml`. The `id` is the kebab-case name of the Spark web component (`IconButton` becomes `icon-button`).
2. Set `kind: component`, `id`, `name`, `metadata.group` (an existing group such as `component.indicators`) and `metadata.updated.date`. Replace every rule and link that you copied.
3. List the file in `spark.dsds.yaml`, in `refs`, next to the components of the same family:

   ```yaml
   - href: ./components/<id>.dsds.yaml
     rel: file
     role: Composant <id>
   ```

   The generator reads only the files that a `rel: file` link reaches. When the link is missing, the build reports `unlisted-file` and `npm run check` fails. If you rename a file, change its `href` too.
4. Fill the links to the sources:
   - `source`: one item per platform, with the file that declares the component and `(exact)` or `(approx)` in the `role`.
   - `specs`: the place that states the props and values, usually the TypeScript types of the package.
   - `$extensions.com.figma`: `fileKey` and `nodeId` come from the Figma URL (`figma.com/design/<fileKey>/...?node-id=29605-21711`, written `29605:21711`). `componentSetKey` is the `key` of the component set in the Figma library. The same block holds the page in the Spark Component Specs file under `specs`.
5. Run `npm run check`. In the last line, the numbers of files and pages must each be one higher than before.

Omit `$extensions.com.figma` when the component, or the part of a component, has no component in the Spark Design System Figma file. Today 28 of the 63 component files omit it. Most are parts of Card, Chip, InputGroup and Tabs. The others, such as `combobox` and `pagination`, have no recorded Figma component. Never write a key that you did not read.

## Write a rule

A rule is an item in `items` of a section with `kind: guidelines`. This one has every field that a rule usually needs:

```yaml
sections:
  - kind: guidelines
    for: all
    items:
      - id: aria-label
        level: must
        statement: Donner un aria-label lisible à chaque Badge.
        evidence:
          - href: https://spark.adevinta.com/1186e1705/p/<page-id>
            role: Spark, page zeroheight, onglet A11Y
        checks:
          - kind: manual
```

- `level` is `must`, `should`, `may`, `should-not` or `must-not`. Write the items of a section in that order. `npm run format` sorts them.
- `statement` is in French.
- `evidence` cites the source of the rule. A rule without a source does not enter. Cite the sources in the order of [Sources](#sources): the code, then zeroheight, then the designer specs, then Figma.
- `checks` belongs on every `must` and `must-not`. Use `programmatic` (with an `href` to the source that verifies it) when a Spark source verifies the rule, otherwise `manual`.
- `id` is optional. Add it when another entry links to the rule. Any rule with an `id` can be the target of a `same-as`, as `<entry-id>#<rule-id>`.

A rule that several components share goes in `shared` of the base document. Each component then reuses it with `same-as`, which takes its statement, evidence and checks from the target:

```yaml
- level: must-not
  refs:
    - to: spark-flexibility#classname-styling
      rel: same-as
```

Give the same `level` as the target, or none. A different level is reported as `level-mismatch`. Never write a value that Spark already holds. Point to it with `source` or `specs`.

## Move a spec into DSDS

A spec stays until its entry holds every rule worth keeping. [`specs/README.md`](../specs/README.md) lists each spec, its entry and its state. For each spec:

1. Find the entry in that table, or create it with [Add an entry](#add-an-entry). The names differ for some specs, for example `modal-dialog` is `dialog`.
2. Keep each rule that has a verified source. Check it against the code first.
3. Translate the rule to French.
4. Give each rule a level, an audience (`for`) and a check.
5. Drop the value tables, the prop tables and anything that the spec marks as unverified. Write a real conflict between sources in `spark.dsds.yaml`, once.
6. Point instead of copy: tokens and platform equivalents in `source`, Figma in `$extensions`, shared rules with `same-as`.
7. Move the image to `metadata.preview` of the entry, for example `dsds/components/assets/<id>.png`.
8. Rewrite the citations that name the spec. Search `grep -rn "<name>.md" dsds`. Each match is a `role` that reads "Spec du designer Spark, `<name>.md`". Cite the zeroheight page, Storybook or the code instead, or a permalink to the last commit that holds the file.
9. Delete the spec, its row in the inventory of [`specs/components/README.md`](../specs/components/README.md) and its row in `specs/README.md`.
10. Rebuild the decision trees with `sh script/decision-tree-build.sh`, then commit the files that changed. A tree links a component to its spec while the spec exists, then to its entry.
11. Run `npm run check`.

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
