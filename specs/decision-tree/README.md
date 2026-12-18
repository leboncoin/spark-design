# Change a decision tree

The web, iOS and Android trees are generated files: `<stack>/decision-tree-<stack>.md`, `<stack>/assets/*.mmd` and `<stack>/assets/*.png`. Do not edit them by hand. Edit a source in `tools/`, then rebuild all trees.

## Sources to edit

| Source | What it holds |
|---|---|
| `tools/decision-tree-web.json` | The upstream web tree of the Spark Storybook (*Components list > Decision tree*). Do not edit it by hand. Replace the whole file when the upstream tree changes. |
| `tools/decision-tree-ios.js` | The iOS adapter. `map` renames a web component to its iOS name. `drop` removes a web component that iOS does not have. |
| `tools/decision-tree-android.js` | The Android adapter. `map` and `drop` work as on iOS, and `patch` adds components that only Android has. |
| `tools/decision-tree-additions.json` | The components that each stack adds to its tree. Its `_doc` key describes the fields of an addition. |

`tools/decision-tree-add.js` applies the additions, `tools/decision-tree-gen.js` writes the `.md` and `.mmd` files, and `tools/decision-tree-render.sh` renders the `.png` files. Each file starts with a comment that gives its usage.

The generator links each component name to its DSDS entry in `dsds/components/`. A name without an entry stays in bold. When the entry has another file name, add the name to `alias` in `tools/decision-tree-gen.js`.

`tools/package.json` holds `{"type":"commonjs"}`. The root `package.json` sets `"type": "module"`, and the tools use `require`, so this file makes Node load them as CommonJS.

## Prerequisites

- Node 24.2 or later.
- Network access for the render step. It runs `npx @mermaid-js/mermaid-cli`, which downloads a headless Chromium.
- `optipng`, optional. When it is installed, the render step recompresses each PNG without loss.

## Build

From the root of the repository:

```sh
npm run trees        # writes the .md and .mmd files, then renders the .png files
npm run trees:check  # writes the .md and .mmd files only
```

Both scripts run `script/decision-tree-build.sh`. The build exits 1 when a step or a render fails.

Commit the regenerated `.md`, `.mmd` and `.png` files.

CI runs the build with `--no-render` and fails when the `.md` or `.mmd` files change. It does not render, so it does not catch a stale PNG. Run `npm run trees` before you commit.

## Shortcut

The Claude Code skill `spark-decision-tree-update` lists the components of each stack, places the missing ones and rebuilds the trees. It is optional.
