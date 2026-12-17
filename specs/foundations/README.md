# Spark Foundations — Inventory

> **Status:** these specs are input to the DSDS documents in [`dsds/foundations/`](../../dsds/foundations), which hold the rules. The code and `leboncoin/spark-tokens` hold the values.
> See [`specs/README.md`](../README.md) for the state of each spec.

Overview of the foundations documented in `specs/foundations/`.

> **Source of values:** the code and the [`leboncoin/spark-tokens`](https://github.com/leboncoin/spark-tokens) repository (W3C DTCG)
> **Reference narrative source (archive):** `archive/legacy/foundation-spark.md` (not in this repository) — historical document, never canonical. For values, consult the code and `leboncoin/spark-tokens`.
> **Figma (observed state):** Design System Spark — file `NsGfE3UnbhEyAPpVf3B60P`

---

## Statuses

| Symbol | Meaning |
|---|---|
| ✅ verified | Content verified in the sources |
| ⚠️ partial | Content partially verified — gaps documented explicitly |
| 🔴 blocked | Not documentable at present — missing source or rebranding in progress |

---

## Inventory

| Foundation | File | Status | Notes |
|---|---|---|---|
| Color | [`color.md`](color.md) | ⚠️ partial | Part Light verified; hovered absent from Figma (pilot families); Pro not DTCG; bindings on 1 Button variant |
| Typography | [typography.md](typography.md) | ⚠️ partial | 16 DTCG tokens (content.small and small-highlight PRESENT — correction); action.callout web = undefined; Figma text styles not verified |
| Spacing | [spacing.md](spacing.md) | ⚠️ partial | 14 tokens: 8 stable DTCG, 6 experimental; CSS custom properties absent; Figma 7 vars (count READ_VERIFIED — correspondence not established) |
| Border Radius | [radius.md](radius.md) | ⚠️ partial | 6 tokens + 4 web CSS aliases; radius.xl delta 24px/28dp intentional (DTCG); Figma ⚪ Radius 6 vars + ⬜️ Corner Radius 4 vars — counts only |
| Border Width | [border.md](border.md) | ⚠️ partial | 4 DTCG tokens; Figma 5 variables — correspondence not established |
| Shadow | [shadow.md](shadow.md) | ⚠️ partial | 10 tokens (5 + 5 inset); {color.shadow} Part Light verified; Figma effect styles not verified |
| Motion | [motion.md](motion.md) | ⚠️ partial | 14 DTCG tokens (7 duration + 7 easing); web confirmed; iOS no named token (DTCG); Android UNVERIFIED (DTCG); no dedicated Motion/Duration/Easing collection observed among the 8 Variables collections inspected (2026-10-29) |
| Dim / Opacity | [`dim.md`](dim.md) | ⚠️ partial | 6 tokens dim-1→dim-full; Figma collection 🫥 Dim READ_VERIFIED (count); DTCG not located (to be verified in color.json) |
| Breakpoints | [`breakpoints.md`](breakpoints.md) | ⚠️ partial | 4 breakpoints (sm=640px…xl=1280px) + cross-platform 3-category grid; no DTCG identified |
| Z-index | [`z-index.md`](z-index.md) | ⚠️ partial | 11 levels (hide=-1 → tooltip=1800); web only; no DTCG identified |
| Accessibility | to be created | 🔴 blocked | No dedicated DTCG — general rules only |
| Iconography | to be created | ⚠️ governance updated | Icons managed by UI Team + Tech Guilds. Spark only provides the [Icon component](https://adevinta.zeroheight.com/styleguide/s/100904/p/11373f). LBC library: [Figma LBC Iconography](https://www.figma.com/design/Bb9KfyAxvpbSprnUDmWUnt/LBC-Iconography) |

---

## Active cross-cutting decisions

| Decision | Scope | Source |
|---|---|---|
| FROZEN — `color.on-accent-container` = `#362555` | DS Owner 2026-10-07 — frozen value, exclude from drift reports | `tokens/themes/part-light.json` |
| DEPRECATED — `color.basic` → `color.support` | Replacement documented in Part Light — not verified in the other themes | `tokens/deprecated/aliases.json` |
| NAMING — `color.danger` | Nonexistent CSS alias — React/Tailwind component prop only | `tokens/deprecated/aliases.json` |
| MIGRATION — `color.ai` family | Web deployed (`#A1479A`), Android LEGACY (`#0C5291`) | `tokens/migrations/rebrand-2026.json` |
| WARNING BUILD — `color.focus` namespace | SD v4 deep-merge — no functional impact | `archive/migration/phase-2-token-validation-2026-10-08.md` |

---

## Figma Variables — verified state (2026-10-29)

The READ-ONLY pilot of 2026-10-29 was conducted via `use_figma` (Plugin API).

> ⚠️ **FIGMA_EVIDENCE_NOT_VERSIONED** — The results of this pilot are documented in the JSONL session transcript only (outside the versioned repo). No report file had been committed to the repository at the time this spec was written.

**8 local collections** confirmed in the DS Spark file (`NsGfE3UnbhEyAPpVf3B60P`):

| Collection | Modes | Variables | Published |
|---|---|---|---|
| `🫥 Dim` | Mode 1 | 6 | ✅ |
| `📐 Spacing` | Mode 1 | 7 | ✅ |
| `🔲 Border Width` | Mode 1 | 5 | ✅ |
| `_Palettes` | Hexadecimal | 161 | No (hiddenFromPublishing) |
| `⚪ Radius` | Mode 1 | 6 | ✅ |
| `🎨 Colors` | 6 modes | 201 | ✅ |
| `⬜️ Corner Radius` | Default, Highlight | 4 | ✅ |
| `Components tokens` | Mode 1 | 1 | ✅ |

The `🎨 Colors` collection contains 201 variables with 6 modes — these are not distinct collections:
`🟠 [PART] LightMode ☀️` · `🟠 [PART] DarkMode 🌚` · `🔵 [PRO] LightMode ☀️` · `🔵 [PRO] DarkMode 🌚` · `🔲 [A11Y] Contrast ☀️` · `🔲 [A11Y] Contrast 🌚`

**Bindings confirmed on 1 Button variant** (node `1:54`, Primary/Main/Filled/Large) — 6 properties inspected (color, spacing, radius). Details in `specs/foundations/color.md`.

**Known limitations:**
- `mcp__figma__get_figma_data` (REST): blocked — OAuth token expired
- `get_variable_defs`: requires an active selection in Figma Desktop
- Coverage: 1 Button variant inspected, pilot families Main/Support/Accent/Error/Success only

---

## Usage rule for Claude Code

1. Read the DSDS entry in [`dsds/foundations/`](../../dsds/foundations) first. It holds the rules. [`specs/README.md`](../README.md) maps each spec to its entry.
2. Use a spec in this directory only when the entry is missing or does not answer the question. Check the status in the frontmatter before you use it.
3. The **Tokens** section references the DTCG files. Never copy the values. Take values from the code and from `leboncoin/spark-tokens`.
4. The mentions `partial`, `blocked`, or "Information not confirmed" are intentional.
5. Figma is always "observed state", never the source of truth for values.
6. Never infer a value absent from a verified section.
