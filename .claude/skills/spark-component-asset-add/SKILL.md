---
name: spark-component-asset-add
description: Add or replace the image of a Spark component (dark version only, exported from the Figma "Spark Component Specs" file) as the metadata.preview of its DSDS entry (dsds/components/<id>.dsds.yaml). Asks the user to confirm the entry, and reports when no entry exists. Use when asked to add or update a component asset, image, screenshot, preview or illustration.
---

# Add a component asset

The image goes where the DSDS entry points: the `metadata.preview.url` of `dsds/components/<id>.dsds.yaml`. For a new image, use `dsds/components/assets/<id>.png`.

## Steps

1. **Get the source image: Figma only, dark only**
   - Source: the Figma file **Spark Component Specs**, https://www.figma.com/design/0QchRdipAVuvVoDfTjLrgQ/Spark-Component-Specs?node-id=19-1592 (fileKey `0QchRdipAVuvVoDfTjLrgQ`, root node `19:1592`).
   - Never use an image from another source (local file, web, other Figma file). If the user provides one, tell them that it must come from this Figma file.
   - Use only the dark version of the component. If none exists, tell the user and stop.
   - Figma MCP: `create_session` with the fileKey, `get_metadata` on `19:1592` to find the dark frame (for example `<Component> / Dark`), ask the user when several frames match, then export it with `get_screenshot` or `download_assets`.
   - Keep a PNG, JPEG, GIF, WebP or SVG file of 5 MB at most. Check with `file <path>` and `ls -l <path>`. Convert with `sips -s format png <src> --out <dest>` if needed.

2. **Resolve the id**
   - From the user's prompt, otherwise from the source file name, in kebab-case (`IconButton` becomes `icon-button`).

3. **Find the entry**
   - Exact match: `dsds/components/<id>.dsds.yaml`.
   - Otherwise: `ls dsds/components` and `grep -ril "<name>" dsds/components`.
   - No candidate: tell the user that no DSDS entry exists for `<id>` and that the image would show nowhere. Ask whether to run `spark-component-add` first, pick another entry or cancel.

4. **Confirm the entry** (AskUserQuestion, always, even on an exact match)
   - Options: the best match (Recommended) and up to 3 other candidates.
   - Say in the question when the entry already has a `metadata.preview` (its file will be replaced).

5. **Copy the image**
   - If the entry has `metadata.preview.url`, overwrite the file it points at. Its path is relative to the entry file.
   - Otherwise copy the image to `dsds/components/assets/<id>.png`. The path must stay inside the repository.

6. **Set the preview**
   - Add or update this block in `metadata`, after `tags`. Write `alt` in French.
     ```yaml
       preview:
         kind: image
         url: assets/<id>.png
         alt: <Name>, version sombre, d’après le fichier Figma Spark Component Specs.
     ```
   - Change nothing else in the entry.

7. **Check and report**
   - Run `npm run check`. It fails when the image is missing, too large, of an unknown type or outside the repository.
   - Report the image path and the entry updated. Commit only when asked, through the `make-commit` skill.
