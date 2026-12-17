---
name: spark-component-asset-add
description: Add (or replace) a component image (dark version only, exported from the Figma "Spark Component Specs" file) in specs/components/assets/ and insert it into the related component spec .md (specs/components/<name>.md). Asks the user to confirm the .md to update, and reports when no related .md exists. Use when asked to add/update a component asset, image, screenshot or preview.
---

# Add a component asset

Files:
- Images: `specs/components/assets/<component>.png` (kebab-case, single dark image — no `light/` / `dark/` subfolders).
- Specs: `specs/components/<component>.md`.

## Steps

1. **Get the source image — Figma only, dark only**
   - Source of truth: Figma file **Spark Component Specs** — https://www.figma.com/design/0QchRdipAVuvVoDfTjLrgQ/Spark-Component-Specs?node-id=19-1592 (fileKey `0QchRdipAVuvVoDfTjLrgQ`, root node `19:1592`).
   - Never use an image from another source (local file, web, other Figma file). If the user provides one, tell them it must come from this Figma file.
   - Use **only the dark version** of the component (dark theme/mode frame). Never export the light one. If no dark version exists for the component, tell the user and stop.
   - Flow (Figma MCP): `create_session` with the fileKey → `get_metadata` on `19:1592` to find the component's dark frame (match by name, e.g. `<Component> / Dark`) → if several or ambiguous candidates, ask the user → export it with `get_screenshot` (or `download_assets`) as PNG.
   - Check the result is a PNG (`file <path>`); convert if needed (`sips -s format png <src> --out <dest>`).

2. **Resolve the component name**
   - From the user's prompt, otherwise from the source file name.
   - Normalize to kebab-case (`Icon Button` → `icon-button`, `IconButton` → `icon-button`).
   - Apply the web↔iOS naming mapping if relevant (e.g. Drawer ↔ BottomSheet, Toast ↔ Snackbar → `toast-snackbar`).

3. **Find the related .md**
   - Exact match: `specs/components/<component>.md`.
   - Otherwise look for close candidates: `ls specs/components/*.md`, `grep -il "<component>" specs/components/*.md`, and the `component:` front-matter key.
   - **No candidate found** → tell the user clearly:
     > No related spec found for `<component>` in `specs/components/`. The image can still be added to `assets/<component>.png`, but no .md will be updated.
     Then ask (AskUserQuestion) whether to: add the image only / pick another .md / cancel.

4. **Ask to confirm the .md to update** (AskUserQuestion, always — even on exact match)
   - Options: the best match (Recommended), other candidates (max 3), "Image only (no .md update)".
   - Mention in the question if an image already exists in `assets/` (it will be overwritten) or if the .md already references an image.

5. **Copy the image**
   - `cp <src> specs/components/assets/<component>.png` (asset name = the confirmed .md basename).

6. **Update the .md**
   - Expected format (same as the other specs), placed right after the front-matter closing `---`, before the `# Component — …` title, with one blank line around it:
     ```markdown
     ![<component>](assets/<component>.png)
     ```
   - If an image line (`![...](assets/...)`) or a legacy `<picture>…</picture>` block already exists → replace it, don't duplicate.
   - Don't touch anything else in the file.

7. **Report**
   - Image path added/overwritten, .md updated (or "no .md updated" + reason).
   - Don't commit unless asked (use the `push` skill if so).
