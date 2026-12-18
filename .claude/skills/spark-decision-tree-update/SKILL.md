---
name: spark-decision-tree-update
description: Update the Spark decision trees (web, iOS, Android) when a component is new: list the components of each stack from the Storybook / Context7 MCPs, place the missing ones in the tree, regenerate the .md and all the images (overview, families, full tree). Use when asked to add a component to the decision tree or to sync the decision tree with the libraries.
---

# Update the decision tree

This skill is a shortcut. The manual path, the sources to edit and the build are in [`specs/decision-tree/README.md`](../../../specs/decision-tree/README.md). Read it first.

Run every command from the root of the repository. Two folders hold the scripts:

- `S=.claude/skills/spark-decision-tree-update/scripts`: the helpers of this skill (`storybook.sh`, `context7.sh`, `ts2json.js`, `tree-components.js`). Each file starts with a comment that gives its usage.
- `T=specs/decision-tree/tools`: the tree sources and the build tools.

Never edit the generated `.md`, `.mmd` or `.png` files by hand. Write downloaded data to a fresh temporary folder (`mktemp -d`), not to the repository. Do not commit. The user commits, see `spark-component-add`.

## Before you start

- Node 24.2 or later: run `nvm use` (it reads `.nvmrc`), then check that `node -v` shows 24.2 or later. Then run `npm ci`.
- `curl` and `python3` for `$S/storybook.sh` and `$S/context7.sh`. Check with `command -v curl python3`. If one is missing, use the MCP tools instead.
- Network access for the render step, which runs `npx @mermaid-js/mermaid-cli` and downloads a headless Chromium. Without it, build with `npm run trees:check` and tell the user that the PNG files are stale.
- `optipng` is optional (`command -v optipng`). The render works without it.
- MCP servers: none is required, and the repository has no `.mcp.json`. When the Storybook MCP (`docs-list`, `docs-show`) or the Context7 MCP (`query-docs`) is configured in your client, use it. Otherwise `$S/storybook.sh` and `$S/context7.sh` call the same public endpoints over HTTP, with no key.

## 1. List the components by stack

When the caller names one component (as `spark-component-add` does), skip the audit: run `node $S/tree-components.js`, check that the component is missing from each stack where it exists, and go to step 2.

Otherwise, audit the three libraries:

- **Web**: Storybook MCP `https://main--69d967830091f4360fd30d22.chromatic.com/mcp`.
  - `sh $S/storybook.sh docs-list`, then read the `# Components` section. Ignore `Icons`, hooks and utilities.
  - Upstream tree: download `https://raw.githubusercontent.com/leboncoin/spark-web/main/documentation/helpers/ComponentDecisionTree/decisionTree.ts` to `<tmp>/dt.ts`, then run `node $S/ts2json.js <tmp>/dt.ts <tmp>/up.json`. If it differs from `$T/decision-tree-web.json`, replace that file with it, and remove from `web` in `$T/decision-tree-additions.json` the components that upstream now has.
- **iOS**: Context7 `/leboncoin/spark-ios`.
  - `sh $S/context7.sh /leboncoin/spark-ios "Package.swift products library targets list SparkComponent"`. The `SparkComponent*` dependencies of the `Spark` target are the list (`TextInput` is TextField and TextEditor, `SelectionControls` is Checkbox and RadioButton, `Switch` is Toggle, `Button` includes IconButton).
- **Android**: Context7 `/leboncoin/spark-android`.
  - There is no single list. Query each candidate name one after the other, in bash (zsh does not split a `$VAR` word list): `sh $S/context7.sh /leboncoin/spark-android "Spark<Name> <Name> component"`. Collect the `com/adevinta/spark/components/<package>/<Doc>.md` sources. Each `<Doc>.md` is a component (`appbar/AppBar.md` is TopAppBar, `iconbuttons/toggle/IconToggleButtons.md` is IconToggleButton).

Then run `node $S/tree-components.js` and compare. Show the user a table per stack: in the library, in the tree, **missing**.
Do not add a wrapper or group of an existing leaf (`CheckboxGroup`, `InputGroup`, `TextareaGroup`), a utility with no UI choice, or a sub-part. List them as skipped.

## 2. Place the new components

For each missing component, read its documentation (Storybook `docs-show`, Context7). Add an item to its stack in `$T/decision-tree-additions.json`. The `_doc` key of that file describes the fields.

```json
{"at": "Dropdown", "id": "action-menu", "nodeLabel": "Contextual menu",
 "question": "Does it list actions to trigger (not a value to select)?",
 "component": "Menu", "elseLabel": "Not an action menu"}
```

- The file has one list per stack: `web`, `ios` and `android`. A `web` item changes only the web tree. The iOS and Android trees start from `$T/decision-tree-web.json`, not from the web additions, so add the component to `ios` or `android` too when it exists there.
- The tree is binary. The item replaces the node `at` (a node id or a component name) with a yes or no question: yes leads to `component`, no leads to the existing node.
- Choose the closest node, a sibling with the same intent. The question must tell the new component apart from the existing node.
- `nodeLabel` is required when `at` is a component, otherwise the edge shows the component name. `id` must be unique in the stack, in kebab-case.
- An iOS or Android name of a web component that is already in the tree: update `map` in `$T/decision-tree-ios.js` or `$T/decision-tree-android.js`. A web component that a platform now has: remove it from the `drop` list of that adapter. The generated page lists the dropped names under "Not on this platform".
- The generator links each name to its DSDS entry, otherwise writes it in bold. A component with no entry stays in bold, so add the entry with `spark-component-add` first. When the entry has another file name, add the name to `alias` in `$T/decision-tree-gen.js`. The value is the entry id. The build fails when a bold name matches the id or `name` of an entry.
- Ask the user when the placement is ambiguous.

## 3. Regenerate

```sh
npm run trees        # .md, .mmd and .png
npm run trees:check  # .md and .mmd only, when the render cannot run
```

The build exits 1 when a step or a render fails. Check that it exits 0, that `node $S/tree-components.js` now lists the new components, and look at the overview image and the image of each changed family (Read tool) to check the labels. Report the added components, their questions and the generated files (3 `.md`, 18 `.mmd` and 18 `.png`).

## 4. Update the DSDS entry

If the families change (added, removed or renamed), update the family images in `dsds/decisions/decision-tree.dsds.yaml`. Then run `npm run check`.
