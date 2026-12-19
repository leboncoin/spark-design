# DSDS: the Spark documentation in Design System Doc Spec

DSDS means Design System Doc Spec. It is a YAML format that documents a design system as entries (system, components, tokens, themes) and sections (rules, definitions, steps, examples). People and agents can read it. The documents follow version 0.25.1 of the format, which `package.json` pins as `design-system-documentation-schema`. See [designsystemdocspec.org](https://designsystemdocspec.org).

Each rule has a level (`must`, `should`, `may`, `should-not`, `must-not`), an audience (`for: all`, `human` or `agent`, see below) and, when possible, a check (`checks`). The format points to the source of a fact and does not copy it. A token has a `source` and no value. A component has a `source` and `specs`, and no table of props.

The files describe Spark only: what Spark requires of a screen, with the source of each rule. The text of the documents is in French.

The `for` field of a section sets where the section appears. The HTML site (`npm run dsds:html`) hides the sections with `for: agent`. The MCP server (`.mcp.json`) reads a copy made by `npm run dsds:agent` in `dist/dsds-agent`, without the sections with `for: human`. A section with `for: all`, or with no `for`, appears in both. The site shows no audience tag.

## Words used here

- **Entry**: one thing that a document describes, with a `kind` (`component`, `token`, `theme`, `system` or `entry`) and an `id`. Most entries are one file. The base document also holds shared rules.
- **Section**: a block of an entry, with a `kind` such as `guidelines`, `definitions`, `steps` or `examples`.
- **Rule**: one item in `items` of a `guidelines` section. It has a `level` and, when it needs to be linked, an `id`.
- **Shared rule**: a rule written once, in `shared` of the base document, and reused by other entries with `same-as`.
- **`specs` field**: a field of an entry. It points at the code that states the props and values.

## Where to read

| Path | Content |
| --- | --- |
| `spark.dsds.yaml` | The base document: the Spark system, its sources and their state, the decision for each conflict between sources, the availability per platform, the shared accessibility and platform rules, and the list of the other files. |
| `conflicts.md` | The open decisions for the design system owner, the full account of each conflict between sources, and the detail of the state of each source. For maintainers. The site does not read it. |
| `components/` | One entry per component and per component part (Tabs, Card, Chip, InputGroup): when to use it, how, anatomy, examples, the iOS and Android equivalents, and the Figma links when the component has them. |
| `decisions/` | The four Spark decision pages: actions, overlays, loading, inputs (with the names per platform), and `decision-tree`, which points at the full trees in [`specs/decision-tree`](../specs/decision-tree) and shows their diagrams. |
| `accessibility/` | The accessibility principles, forms (required fields, label, errors), colours (contrast) and content (buttons, images, links, gestures). |
| `governance/` | Flexibility (do not style a component with a class name), the source of truth, what is outside Spark (themes, icons, native components), the "Specs Spark" and Visual guideline pages of zeroheight. |
| `foundations/` | The token families: colours, typography, spacing and `sz` sizes, breakpoints and grid, radius, borders, shadows, opacities, layering, motion. |
| `tokens/` | The tokens that have their own rule: `ai`, `basic` and `danger` (deprecated), `support`, `error`, `focus`, `on-accent-container` (frozen), `overlay`, `dim-3`. |
| `themes/lbc-light.dsds.yaml` | The leboncoin light theme and where it differs from Figma. |
| `ecosystem/` | The Figma libraries of the Spark ecosystem, and the ones not to use. |

The base document lists the other files with `rel: file` links. Keep the file names unchanged so that those links keep working.

## Sources

The documents rely on these sources, in this order: the code (Storybook, and the Spark iOS and Android code), then zeroheight, then the designer specs (Markdown, status `zh-draft`, now deleted, so a rule that comes from one says so in its evidence), then Figma. Figma shows the observed state only. When a source contradicts a higher one, the higher one wins and the conflict is written in `spark.dsds.yaml`.

DSDS holds the rules. The code and [`leboncoin/spark-tokens`](https://github.com/leboncoin/spark-tokens) hold the values. Context7 and the zeroheight MCP are tools to read a source, not sources.

## How the files are written

- **The `source` of a component holds its equivalent per platform.** Each iOS or Android `source` names the equivalent and says whether the match is exact or approximate. Do not repeat that name in a rule.
- **A shared rule holds the absence from a platform.** `shared-platform#absent-ios` and `shared-platform#absent-android` in the base document have a `programmatic` check that points to the inventory of that platform (`Package.swift` of Spark iOS, `Components.kt` of Spark Android). A component that is missing on a platform links to the rule with `same-as`, in a section named `Disponibilité par plateforme` (`tags: [platform]`).
- **`$extensions`, namespace `com.figma`.** Most components point to their component in the Spark Design System Figma file (`nodeId`, `componentSetKey`) and to their page in the Spark Component Specs file. Some component files have no such link, see [Add an entry](#add-an-entry).
- **`<dsds:id>` links** connect rules to each other. A rule that several components share (`shared-a11y`, `shared-platform`) is written once and reused with `same-as`.
- **A `manual` check** means that a person reads and decides: the design review.

## Add an entry

A new component gets a DSDS entry.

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
   - `imports`: the import line of the web package, with `platform`, `code` and `package`, as in `badge.dsds.yaml`.
   - `alternatives`: one `to: <entry-id>` item for each component that a reader can use instead. `icon-button.dsds.yaml` lists `button`.
   - `$extensions.com.figma`: `fileKey` and `nodeId` come from the Figma URL (`figma.com/design/<fileKey>/...?node-id=29605-21711`, written `29605:21711`). `componentSetKey` is the `key` of the component set in the Figma library. The same block holds the page in the Spark Component Specs file under `specs`.
5. Say which platforms have the component. A platform that lacks it gets a section `Disponibilité par plateforme` (`tags: [platform]`) that links to `shared-platform#absent-ios` or `shared-platform#absent-android` with `same-as`. `skeleton.dsds.yaml` is an example.
6. Add the image. Remove the copied `metadata.preview`, then run the skill `spark-component-asset-add`. Without this step, the new page shows the Badge image, and `--strict` stays green.
7. Place the component in the decision trees with the skill `spark-decision-tree-update`. [`specs/decision-tree/README.md`](../specs/decision-tree/README.md) explains the trees.
8. Run `npm run check`. In the last line, the numbers of files and pages must each be one higher than before.

Omit `$extensions.com.figma` when the component, or the part of a component, has no component in the Spark Design System Figma file. Today 32 of the 67 component files omit it. 13 are parts of Card, Chip, InputGroup and Tabs. The other 19, such as `combobox` and `pagination`, have no recorded Figma component. Never write a key that you did not read.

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

- `level` is `must`, `should`, `may`, `should-not` or `must-not`. Write the items of a section in that order. `npm run format` does not sort them. Only `npm run lint` warns about the order (DSDS-19, advice).
- `statement` is in French.
- `evidence` cites the source of the rule. A rule without a source does not enter. The site generator reports a `must` or `should` rule that has neither `evidence` nor `same-as`, as `rule-without-evidence`. It does not check `must-not` and `should-not` rules. The exceptions are in `RULES_WITHOUT_EVIDENCE` in `script/dsds-html/build-dsds-html.ts`. Cite the sources in the order of [Sources](#sources): the code, then zeroheight, then Figma. The designer specs are deleted, so a new rule never cites one.
- `checks` belongs on every `must` and `must-not`. Use `programmatic` (with an `href` to the source that verifies it) when a Spark source verifies the rule, otherwise `manual`.
- A rule for one platform starts with "Sur le web, ", "Sur iOS, " or "Sur Android, ". A rule for both apps starts with "Sur iOS et Android, ". Put several such rules in a section with `tags: [platform]`. A rule without that start is true on every platform. `for` is the audience of the section (`all`, `human` or `agent`), not the platform.
- `id` is optional. Add it when another entry links to the rule. Any rule with an `id` can be the target of a `same-as`, as `<entry-id>#<rule-id>`.

A rule that several components share goes in `shared` of the base document. Each component then reuses it with `same-as`, which takes its statement, evidence and checks from the target:

```yaml
- level: must-not
  refs:
    - to: spark-flexibility#classname-styling
      rel: same-as
```

Give the same `level` as the target, or none. A different level is reported as `level-mismatch`. Never write a value that Spark already holds. Point to it with `source` or `specs`.

## Record a conflict

Two sources can disagree. Write the conflict in two places, with the same `id`.

1. Write the decision in the section "Les conflits entre les sources" of the entry `spark` in `dsds/spark.dsds.yaml`. Each conflict is an item with a kebab-case `id`, a `term` that names the subject (a component and a topic, not "le spec") and a `definition` in French. The definition is short. It says which source wins, or that the conflict is not settled, and what the entries retain. Product owners and designers read it.
2. Write the full account in [`conflicts.md`](conflicts.md), under a heading with the same `id`. It says what each source states, with the file names. Maintainers read it.

```yaml
- id: <kebab-case-id>
  term: <Le sujet du conflit>
  definition: "<La source qui l’emporte, ou « Non tranché », et ce que l’entrée retient.>"
```

Then link the conflict from each entry that it affects. Add a section `Conflit entre les sources` with a `same-as` link. `dialog.dsds.yaml` does this for `spark#dialog-ios`.

```yaml
- kind: definitions
  for: all
  title: Conflit entre les sources
  items:
    - refs:
        - to: spark#<kebab-case-id>
          rel: same-as
```

Every conflict must be linked from at least one entry. The site generator reports the ones that are not, under the problem type `conflict-not-linked`.

## Check the documents

You need [Node.js](https://nodejs.org) 24.2 or later. Node runs the TypeScript generator directly, with no build step, and the generator uses `import.meta.main`, which Node has from 22.18 and 24.2. The `engines` field of `package.json` only warns. On Node 22.18 to 24.1, the generator exits with code 2 and names the version that it found. On an older Node, it stops with a Node error.

```sh
npm ci
npm run check
```

`npm ci` installs the versions in `package-lock.json` and leaves the file unchanged. `npm install` can rewrite it.

`npm run check` runs these steps in order and stops at the first one that fails. You can also run each one alone. The last step writes the site to `dist/dsds`.

1. `npm run validate`: the official validator, strict.
2. `npm run format:check`: field order. `npm run format` fixes it.
3. `npm run lint`: the advisory documentation rules.
4. `npm test`: the tests of the generator, including a build of these documents.
5. `npm run dsds:html -- --strict`: a build of the site that fails on any problem.

A green run ends with a line such as `DSDS : 96 fichiers, 98 pages, 7558 Ko, 248 ms, 0 problème → /path/to/dist/dsds`. The numbers change as the documents grow. What matters is `0 problème`.

### When `npm run check` fails

| Step | Typical cause | Fix |
| --- | --- | --- |
| `validate` | A document breaks the format: a field is unknown, misspelt or of the wrong type, or a link points at an entry that does not exist. | Read the file and the path in the message, for example `sections[1].items[1]`, and correct that field. |
| `format:check` | Fields are not in the order that the format asks for. It does not check the order of items. | Run `npm run format`, then `npm run check` again. |
| `lint` | It does not fail. It prints advice. | Read the warnings and fix those that apply to your change. |
| `test` | A test of the generator fails. A test also builds the real documents, so a problem in a document can fail it. | Read the name of the failing test. If you changed only documents, run the last step to see the problem. |
| `dsds:html -- --strict` | A problem in a document. The build prints one line per problem on the screen. | Find the type in [Command line and problems](#command-line-and-problems). |

## Read as HTML

`npm run dsds:html` writes a static site to `dist/dsds` (ignored by Git). It has one page per entry, one index page that lists the entries by kind and group, `dsds:` links as real links, the reverse relations ("used by") and a search box. The search needs JavaScript and loads its index when you use it. The text of the site is in French.

Open `dist/dsds/index.html` in a browser. It works from disk, search included. To serve the folder, run `npx serve dist/dsds`. The first run needs the network, to download `serve`.

The site of `main` is at [leboncoin.github.io/spark-design](https://leboncoin.github.io/spark-design/). A pull request has no hosted copy. Download its `dsds-site` artefact (kept 7 days), unzip it and open `index.html`.

The workflow `DSDS` builds and checks the site. It runs on every push to `main`, and on a pull request that changes one of these paths:

- `dsds/**` and `script/dsds-html/**`
- `specs/decision-tree/**`, `script/decision-tree-build.sh` and `.claude/skills/spark-decision-tree-update/**`
- `package.json`, `package-lock.json`, `.nvmrc` and the two workflow files (`dsds.yml` and `dsds-pages.yml`)

The decision-tree paths are there because the entry `decision-tree` shows images from `specs/decision-tree`. The workflow also rebuilds the trees without rendering and fails when the committed files differ from their sources.

The generator is in [`script/dsds-html`](../script/dsds-html). It follows the processing rules of [designsystemdocspec.org/processing](https://designsystemdocspec.org/processing).

### What a page shows

- **Search.** Press <kbd>/</kbd> to move to the search box. The search reads the name, the id, the group, the first 220 characters of the description and the first 3000 characters of the text of the items. Every word of the query must match, and accents count. The list holds 10 results at most. <kbd>Enter</kbd> opens the first result, <kbd>↓</kbd> and <kbd>↑</kbd> move in the list and <kbd>Esc</kbd> clears the box.
- **Sidebar.** It lists every entry by kind and group. The kind of the current page is open, and the list scrolls to the current entry.
- **Narrow window.** The sidebar becomes a drawer. The "Menu" button opens it, and the close button or <kbd>Esc</kbd> closes it. Without JavaScript, the "Menu" link opens it.
- **Table of contents.** "Sur cette page" lists the sections of the entry, its technical sheet and its relations. A row of tabs links to the same sections. A page shows both when it has two items or more, and the section on screen is marked in both.
- **Theme.** A button in the bar at the top switches between the light and dark themes. The theme follows the system until the reader picks one, and the browser keeps the pick.
- **Previous and next.** Two links at the end of a page go to the neighbouring entries of the same group, in alphabetical order. A group of one entry has none.
- **Mentionné dans.** In the relations of a page, this list names the entries whose text links to the page with a `dsds:` link.
- **Copy buttons.** Each code block has a "Copier" button. Each rule has a link to itself that copies its address.
- **Technical sheet.** "Fiche technique" shows the `source`, `imports`, `specs`, traits and combinations of the entry, when it has them.

### Images

A Markdown image in a document shows in the site when all of these are true:

- Its path is relative to the file of the entry.
- The file is a PNG, JPEG, GIF, WebP or SVG image of 5 MB at most.
- The file is inside this repository.

The image is copied to `assets/`. These cases differ:

- A local image that cannot be used is reported as `image-not-embedded`, and the page shows its alternative text.
- An image with a web address, a path that starts with `/` or an address that starts with `#` shows its alternative text. Nothing is reported, and `--strict` still passes.

An entry can set `metadata.preview` to show a figure above its sections. It takes `kind: image`, `url`, `alt` and `note`. The `url` is a local path, under the rules above, or an `http` or `https` address. A preview that cannot be used shows nothing. A local file that cannot be used is also reported.

The component previews are in `dsds/components/assets/`. Most are WebP files from the Android `spark-catalog` (night variant). The others are PNG files, kept for the components that have no Android image and for `text-link`, whose Android image breaks the word over two lines. The skill `spark-component-asset-add` adds or replaces one.

### Command line and problems

```sh
node script/dsds-html/build-dsds-html.ts [--base dsds/spark.dsds.yaml] [--out dist/dsds] [--palette lbc|m3] [--strict]
```

`npm run dsds:html -- <flags>` runs the same command.

| Flag | Default | Meaning |
| --- | --- | --- |
| `--base` | `dsds/spark.dsds.yaml` | The base document. |
| `--out` | `dist/dsds` | The folder for the site. With `--palette m3`, the default is `dist/dsds-m3`. |
| `--palette` | `lbc` | The colours of the site. `lbc` is the leboncoin Part palette. `m3` keeps the Material Design 3 colours. |
| `--strict` | off | Exit with code 1 when there is any problem. |

Both paths resolve from the current folder.

| Exit code | When |
| --- | --- |
| 0 | The site is written. Without `--strict`, this is true even when there are problems. |
| 1 | `--strict` is set and there is at least one problem. |
| 2 | A usage error (an unknown flag, an extra argument or a base document that does not exist) or a Node from 22.18 to 24.1, which the generator rejects and names. An older Node stops with its own error before the generator runs. The message and, for a usage error, the usage line go to the error output. |

The summary line goes to the standard output. Each problem goes to the error output, as `type: message (place)`, in French. The folder gets `index.html`, one `<id>.html` per entry, `style.css`, `search.js`, `search-index.js`, `enhance.js` and `assets/`.

The home page of the site lists the problems under "Problèmes de lecture". It leaves out the three `file-*` problems, so it can say "Aucun problème" while `--strict` fails. The command line and `--strict` count all of them.

| Type | Cause | Fix |
| --- | --- | --- |
| `entry-without-id` | An entry has no `id`. | Add the `id`. |
| `duplicate-entry` | Two entries have the same `id`. The second is dropped. | Rename one. |
| `unlisted-file` | A `*.dsds.yaml` file under `dsds/` that no `rel: file` link reaches. Its entries are not read. | Add the link to `spark.dsds.yaml`, see [Add an entry](#add-an-entry). |
| `file-unreadable` | A listed file is not valid YAML. The site hides it. | Fix the syntax. `npm run validate` gives the line. |
| `file-outside` | A `rel: file` link is a web address, or leaves the folder of the base document. The site hides it. | Use a relative path inside `dsds/`. |
| `file-missing` | A `rel: file` link names a file that does not exist. The site hides it. | Correct the path. Update it when you rename a file. |
| `image-not-embedded` | A local image is missing, of an unknown type, outside the repository or over 5 MB. | See [Images](#images). |
| `unresolved-entry` | A `to` or a `dsds:` link names an entry that does not exist. | Correct the entry `id`. |
| `unresolved-item` | A `to` or a `dsds:` link names an address that the entry does not have. | Add an `id` to the rule, or correct the address. |
| `ambiguous-address` | Two items of an entry have the same address, or a link names such an address. | Give one of the items an `id`. |
| `same-as-kind` | A `same-as` reuses an item of another kind. | Point at an item of the same kind. |
| `level-mismatch` | A reusing rule states a level that differs from the rule that it reuses. | Remove the level, or make it the same. |
| `malformed-link` | A `dsds:` link is not an entry `id`, optionally followed by `#` and an address. It has a space or another character that an `id` cannot hold. | Write `<dsds:entry-id>` or `<dsds:entry-id#address>`. |
| `cycle` | A chain of `uses`, `extends`, `same-as` or `replaced-by` links leads back to its start. | Break the chain. |
| `conflict-not-linked` | An item of "Les conflits entre les sources" in `spark.dsds.yaml` has no `id`, or no other entry links it with a `to` or a `dsds:` link. An item reuses only its first `same-as` link. | Give the conflict an `id`, then link it, see [Record a conflict](#record-a-conflict). |
| `rule-without-evidence` | A `must` or `should` rule has no `evidence` and no `same-as` link. | Add the source of the rule under `evidence`, or reuse a rule with `same-as`. |
