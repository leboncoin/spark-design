---
name: spark-component-asset-add
description: Add or replace the image of a Spark component (dark version only, from the Android spark-catalog, or from the Figma "Spark Component Specs" file when Android has none) as the metadata.preview of its DSDS entry (dsds/components/<id>.dsds.yaml). Asks the user to confirm the entry, and reports when no entry exists. Use when asked to add or update a component asset, image, screenshot, preview or illustration.
---

# Add a component asset

The image goes where the DSDS entry points: the `metadata.preview.url` of `dsds/components/<id>.dsds.yaml`. For a new image, use `dsds/components/assets/<id>.webp` (Android image) or `dsds/components/assets/<id>.png` (Figma image). Do not commit. The user commits, see `spark-component-add`.

## Before you start

- Node 24.2 or later: run `nvm use` (it reads `.nvmrc`), then check that `node -v` shows 24.2 or later. Then run `npm ci`.
- For the Android image: a local clone of `leboncoin/spark-android`. Run `git -C <clone> fetch origin main` so that `origin/main` is up to date. Without a clone, read the file through the `gh` skill.
- For the Figma image: the Figma MCP server (`create_session`, `get_metadata`, `get_screenshot`, `download_assets`). The repository has no `.mcp.json`, so it must be configured in your client. Without it, you cannot use the Figma source: tell the user.

## Steps

1. **Resolve the id**
   - From the caller or the user's prompt, in kebab-case (`IconButton` becomes `icon-button`).

2. **Find and confirm the entry**
   - When the caller gives the entry path (as `spark-component-add` does), use it and go to step 3.
   - Exact match: `dsds/components/<id>.dsds.yaml`. Otherwise: `ls dsds/components` and `grep -ril "<name>" dsds/components`.
   - No candidate: stop. Tell the user that no DSDS entry exists for `<id>`, so the image would show nowhere, and that `spark-component-add` creates the entry and then runs this skill.
   - Confirm with AskUserQuestion, even on an exact match. Options: the best match (Recommended) and up to 3 other candidates. Say in the question when the entry already has a `metadata.preview` (its file will be replaced).

3. **Get the source image: Android first, then Figma, dark only**
   - **Source 1, the Android catalogue.** Use it when it has the component. Folder: `spark-catalog/src/main/res/drawable-night-xxxhdpi/` on `origin/main` (night variant). File: `spark_catalog_<name>_large.webp` (736x400).
     - `<name>` is the id in snake_case (`icon-button` becomes `icon_button`). List the folder to find it: `git -C <clone> ls-tree --name-only origin/main spark-catalog/src/main/res/drawable-night-xxxhdpi/`. These names differ: `input` is `input_textfield`, `switch` is `toggle_switch`, `progress` is `progress_bar`, `progress-tracker` is `progress_trackers`, `file-upload` is `fileupload`, `textarea` is `text_area`, `text-link` is `textlink`, `dialog` is `modal`, `toast` is `snackbar`, `segmented-gauge` is `gauge`, `rating-display` is `ratings`, `tabs` is `tab`, `radio-group` is `radio_button`, `bottom-sheet` is `bottomsheet`.
     - When a component has no `_large` file, use the square `spark_catalog_<name>.webp` (400x400) if it exists. `bottom-sheet` does this.
     - Copy the file out of the clone: `git -C <clone> show origin/main:<path> > <dest>`.
   - **Source 2, Figma.** Use it only when the catalogue has no image for the component. File: **Spark Component Specs**, https://www.figma.com/design/0QchRdipAVuvVoDfTjLrgQ/Spark-Component-Specs?node-id=19-1592 (fileKey `0QchRdipAVuvVoDfTjLrgQ`, root node `19:1592`).
     - Figma MCP: `create_session` with the fileKey, `get_metadata` on `19:1592` to find the dark frame (for example `<Component> / Dark`), ask the user when several frames match, then export it with `get_screenshot` or `download_assets`.
   - Never use an image from another source (local file, web, other Figma file). If the user provides one, tell them that it must come from one of these two.
   - Use only the dark version of the component. If neither source has one, tell the user and stop.
   - Look at the image before you use it: open it with the Read tool, which shows PNG and WebP files. Reject an image with a defect, for example a word that breaks over two lines, and tell the user.
   - Keep a PNG, JPEG, GIF, WebP or SVG file of 5 MB at most. Check with `file <path>` and `ls -l <path>`.

4. **Copy the image**
   - If the entry has `metadata.preview.url` and the new image has the same extension, overwrite the file it points at. Its path is relative to the entry file.
   - If the entry has a preview with another extension, copy the image to `dsds/components/assets/<id>.<ext>`, set the new `url`, then delete the old file. Git history keeps it.
   - Otherwise copy the image to `dsds/components/assets/<id>.<ext>`. The path must stay inside the repository.

5. **Set the preview**
   - Add or update this block in `metadata`, after `tags`. Write `alt` and `note` in French.
   - `alt` starts with `Aperçu de <Name> :` (`Aperçu d’<Name> :` before a vowel), then says what the image shows (shapes, text, state) and the background. Write it from the image, never from the old `alt`, because the new image can differ.
     ```yaml
       preview:
         kind: image
         url: assets/<id>.webp
         alt: "Aperçu de <Name> : <ce que l’image montre>, sur un fond en dégradé violet et bleu."
         note: Illustration du catalogue Android de Spark (spark-catalog, variante nuit).
     ```
   - For a Figma image, use `url: assets/<id>.png`, the same `alt` form with the background that the image shows, and `note: Illustration du fichier Figma Spark Component Specs (version sombre).`
   - Set `metadata.updated.date` to today. Change nothing else in the entry.

6. **Check and report**
   - Run `npm run check`. It fails when the image is missing, too large, of an unknown type or outside the repository.
   - Report the image path, its source (Android or Figma) and the entry updated.
