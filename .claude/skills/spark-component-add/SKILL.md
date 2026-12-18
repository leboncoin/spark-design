---
name: spark-component-add
description: Add a new Spark component to the DSDS documentation (dsds/components/<id>.dsds.yaml, in French) from Storybook, the Spark code, a zeroheight link, a Figma link or a local file, register it in dsds/spark.dsds.yaml, then chain the asset and decision tree skills and run npm run check. Also updates an existing entry against the code. Use when asked to add, create, document or update a component, a component entry or a component spec.
---

# Spark: add a new component

Writes `dsds/components/<id>.dsds.yaml`, registers it in `dsds/spark.dsds.yaml`, then adds its image and its place in the decision trees. DSDS holds the rules. Never create a file in `specs/`. The manual steps are in "Add an entry" of [`dsds/README.md`](../../../dsds/README.md). This skill follows them.

## Chain and commit

This section is the reference for the three Spark skills.

- Order for a new component: this skill, then `spark-component-asset-add` for the preview, then `spark-decision-tree-update`. The tree comes last because the generator links a name only to an entry that exists.
- This skill passes the entry path to the asset skill and the component name to the tree skill. The asset skill then skips its confirmation, and the tree skill skips its audit of the libraries. Neither calls this skill back.
- No skill commits. The user commits with `/make-commit` after the report.

## Before you start

- Node 24.2 or later: run `nvm use` (it reads `.nvmrc`), then check that `node -v` shows 24.2 or later. Then run `npm ci`.
- MCP servers, configured in your client (the repository has no `.mcp.json`):
  - Context7 (`query-docs`) for the Spark web documentation. Without it, read the npm package and the GitHub code.
  - `adevinta` (zeroheight). Without it, follow the fallback in [Inputs](#inputs).
  - Figma, only for a Figma link. Without it, tell the user that you cannot read the link.

## Inputs

Read every source that exists for the component. Ask with AskUserQuestion when the user gives no component name or link.

| Source | How to read it |
|---|---|
| Storybook and Spark web | Context7 or the `npm:@spark-ui/components/<name>` package, and `github.com/leboncoin/spark-web` (`packages/components/src/<name>`) |
| Spark iOS and Android | `github.com/leboncoin/spark-ios` and `github.com/leboncoin/spark-android`: the file that declares the component type |
| zeroheight link | `adevinta` MCP: `list-styleguides`, then `search-pages` or `list-pages`, then `get-page`. Read every tab except Code: Overview, Design Guidelines, Content and A11Y hold different rules. Cite the tab that states the rule, at its address `https://spark.adevinta.com/1186e1705/p/<id>-<name>/b/<tab>`, with the role `Spark, page zeroheight, onglet <tab name>`. |
| Figma link (`figma.com/design/:fileKey/...?node-id=X-Y`) | Figma MCP: `create_session` (fileKey), `get_metadata` (nodeId, `-` becomes `:`), then `get_design_context` or `get_screenshot`. Load the `figma-design-to-code` skill before `get_design_context`. |
| Local `.md` file | `Read` the file |

When the zeroheight MCP fails (its monthly quota may be exhausted), read the page in a browser that runs JavaScript, for example the Orca browser (skill `orca-cli`). A plain fetch tool returns only the Overview tab. Find the tab links in the page (they end with `/b/<tab>`), open each tab, and read its text. When no browser can read the page either, use Storybook and the code, and say so in the entry: name Storybook or the code in each `evidence.role`, and give the zeroheight `refs` item, when its URL is known, the role `Page zeroheight, non lue (MCP indisponible)`.

When no source can be read, tell the user and stop. Never invent content.

## Steps

### 1. Resolve the id

- The id is the kebab-case Spark web name (`IconButton` becomes `icon-button`). The iOS and Android names go in `source`.
- If `dsds/components/<id>.dsds.yaml` exists, or `grep -ril "name: <Name>" dsds/components` finds a match, ask the user: **update the entry** (go to [Update an entry](#update-an-entry)), **choose another id** or **cancel**.

### 2. Write the entry

Follow the "how the files are written" rules and the rule-writing section of [`dsds/README.md`](../../../dsds/README.md). Copy the structure of a close entry, for example `dsds/components/chip.dsds.yaml` or `dsds/components/button.dsds.yaml`. Remove the copied `metadata.preview`: the asset skill sets it.

- Write the text in French. Keep component, prop and token names unchanged.
- Give each rule an `evidence` with its source. A rule without a source does not enter.
- Point at the platform code in `source` (one item per platform, with `(exact)` or `(approx)` in the role) and in `specs`. Never copy prop tables, values or tokens.
- Set `metadata.group` to an existing `component.<family>` group, and `metadata.updated.date` to today.
- Add the Figma links in `$extensions.com.figma` and the zeroheight, Figma and code links in `refs`. Omit `$extensions.com.figma` when the component has no component in the Spark Design System Figma file. Never write a key that you did not read.
- For a platform without the component, link to `shared-platform#absent-ios` or `shared-platform#absent-android` with `same-as`, as `dsds/README.md` describes.

### 3. Register the file

Add a `rel: file` item to `refs` in `dsds/spark.dsds.yaml`, next to the components of the same family. A file that is not listed there is not read, and `npm run check` fails with `unlisted-file`.

```yaml
  - href: ./components/<id>.dsds.yaml
    rel: file
    role: Composant <id>
```

### 4. Chain the other skills

Follow [Chain and commit](#chain-and-commit).

1. `spark-component-asset-add` with the entry path: add the dark image as the entry's `metadata.preview`. If no dark image exists, report it and continue.
2. `spark-decision-tree-update` with the component name: place the component in the web, iOS and Android decision trees. Ask the user first if the component is a utility or a primitive.

Do not add a component count or a list of components by hand.

### 5. Check

Run `npm run check`. Run `npm run format` when only `format:check` fails, then run `npm run check` again. Fix every other error before you go on.

### 6. Report

Report the entry path, the sources read and the ones that failed, the asset and tree results, and each rule left without a source and therefore dropped. Tell the user to commit with `/make-commit`.

## Update an entry

Use this when the code, zeroheight or Figma contradicts an entry, or when the user asks to change one.

1. Read the entry, then the code that its `source` and `specs` point at. The code wins over zeroheight and Figma, as [Sources](../../../dsds/README.md#sources) says.
2. Change only the rules that the source contradicts or lacks. For each changed rule:
   - Rewrite `statement` in French.
   - Replace `evidence` with the source you read. Cite code with a line anchor, for example `.../AlertDialog.kt#L105-L107`, and name the file in the `role`.
   - Set `checks` to `programmatic` with an `href` when a Spark source verifies the rule, otherwise to `manual`.
   - Link a rule that another entry already holds with `same-as` instead of copying it.
   - When two sources disagree, link the conflict of the base document with `same-as`, as the `Conflit entre les sources` section of `dsds/components/alert-dialog.dsds.yaml` does.
3. Set `metadata.updated.date` to today.
4. Run `npm run check`, as in step 5.
5. When the platforms or the name change, run `spark-decision-tree-update` with the component name. When the image is wrong, run `spark-component-asset-add` with the entry path.
6. Report the rules changed and their new evidence. Tell the user to commit with `/make-commit`.
