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

You need [Node.js](https://nodejs.org) 24.2 or later. Node runs the TypeScript generator directly, with no build step, and the generator uses `import.meta.main`, which Node has from 24.2. The `engines` field of `package.json` only warns, so an older Node can fail later with an unclear error.

```sh
npm ci
npm run check
```

`npm ci` installs the versions in `package-lock.json` and leaves the file unchanged. `npm install` can rewrite it.

`npm run check` runs these steps in order and stops at the first one that fails. You can also run each one alone. The last step writes the site to `dist/dsds`.

1. `npm run validate`: the official validator, strict.
2. `npm run format:check`: field and item order.
3. `npm run lint`: the advisory documentation rules.
4. `npm test`: the tests of the generator, including a build of these documents.
5. `npm run dsds:html -- --strict`: a build of the site that fails on any problem.

A green run ends with a line such as `DSDS : 94 fichiers, 96 pages, 6603 Ko, 168 ms, 0 problème → /path/to/dist/dsds`. The numbers change as the documents grow. What matters is `0 problème`.

### When `npm run check` fails

| Step | Typical cause | Fix |
| --- | --- | --- |
| `validate` | A document breaks the format: a field is unknown, misspelt or of the wrong type, or a link points at an entry that does not exist. | Read the file and the path in the message, for example `sections[1].items[1]`, and correct that field. |
| `format:check` | Fields or items are not in the order that the format asks for. | Run `npm run format`, then `npm run check` again. |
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

### Images

A Markdown image in a document shows in the site when all of these are true:

- Its path is relative to the file of the entry.
- The file is a PNG, JPEG, GIF, WebP or SVG image of 5 MB at most.
- The file is inside this repository.

The image is copied to `assets/`. These cases differ:

- A local image that cannot be used is reported as `image-not-embedded`, and the page shows its alternative text.
- An image with a web address, a path that starts with `/` or an address that starts with `#` shows its alternative text. Nothing is reported, and `--strict` still passes.

An entry can set `metadata.preview` to show a figure above its sections. It takes `kind: image`, `url`, `alt` and `note`. The `url` is a local path, under the rules above, or an `http` or `https` address. A preview that cannot be used shows nothing. A local file that cannot be used is also reported.

### Command line and problems

```sh
node script/dsds-html/build-dsds-html.ts [--base dsds/spark.dsds.yaml] [--out dist/dsds] [--strict]
```

`npm run dsds:html -- <flags>` runs the same command.

| Flag | Default | Meaning |
| --- | --- | --- |
| `--base` | `dsds/spark.dsds.yaml` | The base document. |
| `--out` | `dist/dsds` | The folder for the site. |
| `--strict` | off | Exit with code 1 when there is any problem. |

Both paths resolve from the current folder.

| Exit code | When |
| --- | --- |
| 0 | The site is written. Without `--strict`, this is true even when there are problems. |
| 1 | `--strict` is set and there is at least one problem. |
| 2 | A usage error: an unknown flag, an extra argument or a base document that does not exist. The message and the usage line go to the error output. |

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
