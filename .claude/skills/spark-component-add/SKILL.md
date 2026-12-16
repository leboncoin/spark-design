---
name: spark-component-add
description: Add a new Spark component spec (specs/components/<name>.md) from a source .md file, a Figma link or a Zeroheight link — convert the source to the spec markdown format, translate it to English if needed, then chain the other skills (asset image, decision tree) and update the README files. Use when asked to add / create / document a new component spec.
---

# Spark — Add a new component spec

Creates `specs/components/<component>.md` from a source, then updates the related assets, decision trees and READMEs.

## Inputs

One source (ask with AskUserQuestion if none is given):

| Source | How to read it |
|---|---|
| Local `.md` file | `Read` the file |
| Figma link (`figma.com/design/:fileKey/...?node-id=X-Y`) | Figma MCP: `create_session` (fileKey) → `get_metadata` (nodeId, `-` → `:`) → `get_design_context` / `get_screenshot` to read texts, variants, states, anatomy. Load `figma:figma-design-to-code` before `get_design_context`. |
| Zeroheight link (`zeroheight.com/...`) | `adevinta` MCP: `list-styleguides` → `search-pages` (or `list-pages`) → `get-page`. Keep the page id (`zh_source`) and the URL (`zh_url`). |

If the source can't be read (MCP not connected, page not found, link invalid), tell the user and stop — never invent content.

## Steps

### 1. Resolve the component name

- File name: kebab-case of the component name (`Text Area` → `text-area.md`).
- Apply the web → iOS mapping when relevant (Drawer = BottomSheet, etc.).
- If `specs/components/<name>.md` already exists (check also `grep -il "component: <name>"`), tell the user and ask: **overwrite** / **choose another name** / **cancel**.

### 2. Read the source and translate

- Extract only what the source says. Unknown or unverifiable info → mark `UNVERIFIED` / `PARTIAL` / `UNKNOWN` (see `specs/components/README.md` rules). Never invent values, props, variants or behaviors.
- Reference tokens by name — never copy their values.
- **Translate everything to English** if the source is in another language (French, etc.). Keep component / prop / token names untranslated.

### 3. Write the spec in the existing format

Use an existing spec (e.g. `specs/components/tag.md`) as the template. Structure:

```markdown
---
component: <name>
status: zh-draft
zh_source: <zh page id or N/A>
zh_url: <zh url or N/A>
figma_url: <figma url — only if source is Figma>
platforms: [web, android, ios]   # only the platforms confirmed by the source
spec_drafted: <today YYYY-MM-DD>
---

# Component — <Title>

> **Status:** zh-draft — <source> only (<date>)

---

## Overview
## Anatomy
## Types & Variants
## Sizes
## States
## Accessibility
## Usage
### When to use
### When NOT to use
## Platforms
## Sources
```

- Omit a section only if the source has nothing for it (or write `UNKNOWN — not in source`).
- `## Sources` table: `| Source | Type | Date | Confidence |` with the real source used.
- Do not add the image line here — step 4 does it.

### 4. Chain the other skills

1. **`spark-component-asset-add`** — add the dark image from the Spark Component Specs Figma file and insert it in the new `.md`. If no dark image exists, report it and continue.
2. **`spark-decision-tree-update`** — place the new component in the web / iOS / Android decision trees. Ask the user before running it if the component is not a real selectable component (utility, primitive).

### 5. Update the READMEs

- **`README.md` (root)** — `## 🧩 Components` table: insert `[<Title>](specs/components/<name>.md)` in **alphabetical order**, keeping the 4-columns grid (shift the following cells, fill the last row with empty cells `|  |`).
- **`specs/components/README.md`** — `## Component inventory`: add a row in the right category table (ACTIONS, INDICATORS, LAYOUT, VISUAL ASSETS, NAVIGATION, OVERLAYS, DATA INPUTS), alphabetical, with columns `Component | Zeroheight | Storybook | Android | iOS | Spec PS`. Use `NOT_SEARCHED` for what was not verified. Ask the user for the category if unclear. If the component was listed in a "without spec" table, move it. Update the component count in the `> **Status:**` line.

### 6. Report

List: the created `.md`, the source and language (translated or not), the asset result, the decision tree result, the README changes, and every `UNVERIFIED`/`UNKNOWN` mark left. Don't commit unless asked (then use the `push` skill).
