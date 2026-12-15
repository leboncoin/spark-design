---
foundation: color
status: partial
dtcg_source: tokens/themes/
verified_dtcg: 2026-10-08
verified_contrast_dtcg: 2026-10-29
verified_figma: 2026-10-29
verification_method: >-
  Part Light — direct reading of tokens/themes/part-light.json (2026-10-08).
  Contrast Light — direct reading of tokens/themes/part-light-more-contrast.json (2026-10-29).
  Figma — Plugin API use_figma pilot on file NsGfE3UnbhEyAPpVf3B60P (2026-10-29,
  session only, not versioned in the repo).
---

# Foundation — Color

> **Status:** partial
> **Canonical source:** [`tokens/themes/`](../../tokens/themes/)
> **Verifications:** DTCG Part Light (2026-10-08) · DTCG Contrast Light (2026-10-29) · Figma Plugin API pilot (2026-10-29)
> ⚠️ `context/foundation-spark.md` reflects Part Light only — Part Dark: consult `tokens/themes/part-dark.json` directly.

---

## Overview

Spark uses a **semantic** token system. No primitive palette (e.g. `Clementine.500`) is exposed in CSS — each token expresses a role, not a raw color.

The primitives exist in `tokens/primitives/part.json` as an internal reference and are used as alias targets in the DTCG theme files. They are not accessible in CSS.

### Part themes (implemented in DTCG)

4 Part themes available, applied via `data-theme` on the root HTML element:

| Theme | CSS selector | DTCG source | Verification |
|---|---|---|---|
| `light` | `[data-theme='light']` | [`tokens/themes/part-light.json`](../../tokens/themes/part-light.json) | ✅ read 2026-10-08 |
| `dark` | `[data-theme='dark']` | [`tokens/themes/part-dark.json`](../../tokens/themes/part-dark.json) | ⚠️ structure verified, values not read |
| `light-more-contrast` | `[data-theme='light-more-contrast']` | [`tokens/themes/part-light-more-contrast.json`](../../tokens/themes/part-light-more-contrast.json) | ⚠️ structure read 2026-10-29, partial mapping |
| `dark-more-contrast` | `[data-theme='dark-more-contrast']` | [`tokens/themes/part-dark-more-contrast.json`](../../tokens/themes/part-dark-more-contrast.json) | ⚠️ not read — structure presumed similar to Contrast Light |

> **Pro note:** The Pro themes exist as modes in the Figma Variables (see §Figma — Modes). No Pro DTCG source exists in this repository — `tokens/themes/` contains no Pro files. See §Tokens §Pro Theme.

### Contrast themes (`*-more-contrast`)

The Contrast themes have a **DTCG structure different from the Part themes**: a single `_intentional_rule` rule covers all intentional families (Main, Support, Accent, AI, Success, Alert, Error, Info, Neutral) — the tokens are not defined family by family.

**Example values read in `tokens/themes/part-light-more-contrast.json` (2026-10-29, Contrast Light only):**

> The DTCG file remains the canonical source. These values are given for illustration.

| Role | Value |
|---|---|
| `{Intent}` — all families | `#484848` |
| `On {Intent}` | `#F9F9F9` |
| `{Intent}-hovered` | `#5E5E5E` |
| `{Intent}-container` | `#E6E6E6` |
| `On {Intent}-container` | `#1A1A1A` |
| `{Intent}-container-hovered` | `#F1F1F1` |

According to `context/foundation-spark.md` §Available themes and the `$description` of the DTCG file: these themes replace the intentional colors with this monochrome palette. Color differentiation between intentional families is absent (all families share the same gray values). The DTCG `$description` mentions "WCAG AAA accessibility" — **this claim is a declaration of the source, not independently audited in this Personal OS.**

> ⚠️ **Contrast Dark (`part-dark-more-contrast.json`): NOT VERIFIED.** The file exists in the repo but has not been read. Its structure is assumed similar to Contrast Light — do not extrapolate values from it without directly reading the DTCG file.

**Particular structure**: unlike `part-light.json`, the Contrast themes do not define tokens per family. The count of 82 tokens does not apply to these themes.

---

## Usage

- **Always use the semantic token names** — never raw hex values.
- **Family intent first**: choose the intent family (`main`, `success`, `error`…), then the role (`on-`, `-container`…).
- **No primitive palette exposed in CSS**: `Clementine.500` does not exist as a CSS variable.
- **`✨ NEW` tokens** (rebranding): verify platform compatibility before production use.
- **Hovered states**: the `*-hovered` tokens are defined in `tokens/`; in the pilot families (Main, Support, Accent, Error, Success), they are absent from the Figma Variables — verification not extended to the other families.

### Family anatomy

| Suffix | Role |
|---|---|
| `--color-{family}` | Main color |
| `--color-on-{family}` | Text / icon on `{family}` |
| `--color-{family}-hovered` | Hover state |
| `--color-{family}-container` | Subdued version for surfaces and backgrounds |
| `--color-on-{family}-container` | Text / icon on the container |
| `--color-{family}-container-hovered` | Container hover |

The `main`, `support`, `accent` families also have `--color-{family}-variant` and `--color-on-{family}-variant`.
Source: `context/foundation-spark.md` §"Color token anatomy" · [`tokens/themes/part-light.json`](../../tokens/themes/part-light.json)

---

## Tokens

### Family structure — Part Light

| Family | DTCG tokens | Web CSS tokens | DTCG source | Status |
|---|---|---|---|---|
| `main` | 9 | 9 | `color.main.*` in `part-light.json` | ✅ stable |
| `support` | 9 | 9 | `color.support.*` | ✅ stable |
| `accent` | 9 | 9 | `color.accent.*` | ✅ stable — ⚠️ FROZEN on `on-accent-container` |
| `success` | 6 | 6 | `color.success.*` | ✅ stable |
| `alert` | 6 | 6 | `color.alert.*` | ✅ stable |
| `error` | 6 | 6 | `color.error.*` | ✅ stable |
| `info` | 6 | 6 | `color.info.*` | ✅ stable |
| `neutral` | 6 | 6 | `color.neutral.*` | ✅ stable |
| `background` | 4 | 4 | `color.background.*` | ✅ stable |
| `surface` | 9 | 9 | `color.surface.*` — includes `surface-dark.*` NEW | ✅ stable / NEW |
| `ai` | 6 | 6 | `color.ai`, `color.on-ai`, `color.ai-hovered`… | 🔄 rebranding IN PROGRESS |
| Cross-cutting | 6 | 6 | `outline`, `outline-high`, `overlay`, `on-overlay`, `shadow`, `focus` | ✅/NEW |
| **Part Light total** | **82** | **82** | — | — |

Count source: [`archive/migration/token-inventory-2026-10-07.md`](../../archive/migration/token-inventory-2026-10-07.md) · verification [`tokens/themes/part-light.json`](../../tokens/themes/part-light.json) 2026-10-08.

> The full hex values are in [`tokens/themes/part-light.json`](../../tokens/themes/part-light.json). This spec does not copy them.
> Resolved narrative source (Part Light only): `context/foundation-spark.md` §"Color tokens — light theme values".

### Part Dark

DTCG source: [`tokens/themes/part-dark.json`](../../tokens/themes/part-dark.json)

Same 12 families, 82 tokens, different values.
**Not reflected in `context/foundation-spark.md`** — documented gap. Consult `part-dark.json` directly.
Structure verified (file present in the repo). Values not read in this Personal OS.

### Contrast themes (A11Y)

See §Overview §Contrast themes for the special `_intentional_rule` structure and the Contrast Light example values.

DTCG sources:
- [`tokens/themes/part-light-more-contrast.json`](../../tokens/themes/part-light-more-contrast.json) — structure and examples read (2026-10-29)
- [`tokens/themes/part-dark-more-contrast.json`](../../tokens/themes/part-dark-more-contrast.json) — **not read** — canonical source to consult directly

### Pro Theme

The Pro modes (`🔵 [PRO] LightMode ☀️` and `🔵 [PRO] DarkMode 🌚`) are observed in the Figma Variables (collection `🎨 Colors`, 201 variables, 6 modes). **No Pro DTCG source exists in this repository** — `tokens/themes/` contains no Pro files, and no Pro token can be referenced via this directory.

For the available information on the Pro theme: [`team/Foundation-spark-leboncoin.md`](../../team/Foundation-spark-leboncoin.md) only.
Documented Pro primitive palette: Iris · Violet · Scilla · Euphorbia · Poppy · Sunflower · Halcyon · Obsidia. Pro font: Plus Jakarta Sans.

---

## Figma

### Variable collections (2026-10-29 — READ_VERIFIED via use_figma Plugin API)

> ⚠️ **FIGMA_EVIDENCE_NOT_VERSIONED** — This pilot is documented in the JSONL session transcript only (outside the versioned repo).

The DS Spark file (`NsGfE3UnbhEyAPpVf3B60P`) contains 8 local collections. Collections relevant to colors:

| Collection | Mode(s) | Variables | Notes |
|---|---|---|---|
| `🎨 Colors` | 6 modes (see below) | 201 | Main collection — semantic colors |
| `_Palettes` | Hexadecimal | 161 | Hex primitives — `hiddenFromPublishing: true` |

### `🎨 Colors` modes — DTCG correspondence

The 6 modes are modes of a single collection, not distinct collections:

| Figma mode | DTCG correspondence | Verification level |
|---|---|---|
| `🟠 [PART] LightMode ☀️` | [`tokens/themes/part-light.json`](../../tokens/themes/part-light.json) | Mapping confirmed — file read + pilot TOKEN_MATCH (5 families) |
| `🟠 [PART] DarkMode 🌚` | [`tokens/themes/part-dark.json`](../../tokens/themes/part-dark.json) | Structural correspondence — values not read |
| `🔵 [PRO] LightMode ☀️` | Absent from `tokens/` in this repository | Observed in Figma — no DTCG source in this repo |
| `🔵 [PRO] DarkMode 🌚` | Absent from `tokens/` in this repository | Observed in Figma — no DTCG source in this repo |
| `🔲 [A11Y] Contrast ☀️` | [`tokens/themes/part-light-more-contrast.json`](../../tokens/themes/part-light-more-contrast.json) | Structural correspondence — DTCG file read (2026-10-29), partial value mapping |
| `🔲 [A11Y] Contrast 🌚` | [`tokens/themes/part-dark-more-contrast.json`](../../tokens/themes/part-dark-more-contrast.json) | Presumed correspondence — DTCG file **not read** |

### Figma vs DTCG naming convention

| System | Notation | Example |
|---|---|---|
| DTCG (`tokens/`) | Dot notation, lowercase | `color.main`, `color.on-main` |
| Figma Variables | Slash notation, Title Case | `Main/Main`, `Main/On Main` |

### Confirmed bindings — Button (1 variant, 2026-10-29)

Inspected variant: `Button 🖥️ 🤖 🍎` — `Appearance=Primary, Intent=Main, Design=Filled, Sizes=Large, States=Default` (node `1:54`)

| Inspected property | Figma variable | Resolved value | Status |
|---|---|---|---|
| Background fill | `Main/Main` (`17758:924`) | `#EC5A13` | **BINDING_CONFIRMED** ✅ |
| Label text fill | `Main/On Main` (`17758:925`) | `#FFFFFF` | **BINDING_CONFIRMED** ✅ |
| Item spacing | Spacing var `17759:42427` | — | **BINDING_CONFIRMED** ✅ |
| Padding H | Spacing var `17759:42428` | — | **BINDING_CONFIRMED** ✅ |
| Padding V | Spacing var `17759:42423` | — | **BINDING_CONFIRMED** ✅ |
| Border radius (×4) | Radius var `25611:13340` | — | **BINDING_CONFIRMED** ✅ |

The 6 properties inspected on this variant have confirmed Variable bindings. Other properties and variants were not inspected — the total coverage of the Button component is not verified.

### Pilot mapping — Part Light semantic colors (2026-10-29)

Scope: Main, Support, Accent, Error, Success families only.

| Classification | Scope | Note |
|---|---|---|
| `TOKEN_MATCH` | Stable tokens of the 5 pilot families — identical values DTCG ↔ Figma | Non-pilot families: not verified |
| `TOKEN_ONLY` | `*-hovered` tokens — observed absent from Figma Variables on the 5 pilot families | Not verified for the other families |
| `FROZEN` | `color.on-accent-container`: DTCG `#362555` ≠ Figma `#360F57` — documented gap, frozen by DS Owner | See §Governance |
| `EXPECTED_MIGRATION_DRIFT` | `ai` family: Figma = Blueberry legacy, web = Mauve rebrand | Expected — rebrand IN PROGRESS |

Families not inspected in this pilot: `alert`, `info`, `neutral`, `background`, `surface`, cross-cutting.

### Figma access limitations

| Tool | Status | Reason |
|---|---|---|
| `use_figma` Plugin API | ✅ READ_VERIFIED | Operational — used for this pilot |
| `mcp__figma__get_figma_data` (REST) | ❌ BLOCKED | Figma OAuth token expired — to be renewed |
| `get_variable_defs` | ⚠️ Requires selection | Not a security block — Figma Desktop UX |
| Variables writing | UNTESTED | Not tested in this pilot |

---

## Platforms

> ⚠️ The deployment of stable tokens on Android and iOS has not been verified token by token in this Personal OS. Only the `ai` family has been confirmed platform by platform via [`tokens/migrations/rebrand-2026.json`](../../tokens/migrations/rebrand-2026.json) and [`team/Foundation-spark-leboncoin.md`](../../team/Foundation-spark-leboncoin.md).

| Token | Web | Android | iOS |
|---|---|---|---|
| `--color-ai` | `#A1479A` ✅ NEW | `#0C5291` LEGACY 🔄 | UNVERIFIED |
| `--color-ai-container` | `#F8EAF4` ✅ NEW | `#C2E0FA` LEGACY 🔄 | UNVERIFIED |
| `--color-on-ai-container` | `#141110` ✅ NEW | `#152233` LEGACY 🔄 | UNVERIFIED |
| `--color-focus` | `#0000FF` ✅ NEW | UNVERIFIED | UNVERIFIED |
| `--color-surface-dark` | ✅ NEW | UNVERIFIED | UNVERIFIED |

---

## Accessibility

- The `*-more-contrast` themes replace the intentional colors with a monochrome (gray) palette. See §Overview §Contrast themes for the Contrast Light values and the `_intentional_rule` structure.
- `--color-focus` is reserved for keyboard focus outlines. Usage outside this context not documented.
- **WCAG contrasts:**
  - `context/foundation-spark.md` §Notable points states: "WCAG AA/AAA contrast ratios are verified internally for each `{color}` / `on-{color}` pair" — mention in the source document, not audited per token in this Personal OS.
  - The DTCG `$description` of `part-light-more-contrast.json` mentions "WCAG AAA accessibility" for the Contrast themes — declaration of the source, not independently audited.
  - **Do not use these mentions to justify WCAG compliance decisions without an independent audit.**

---

## Governance

### FROZEN token

> ⚠️ **`color.on-accent-container` — FROZEN BY DS OWNER — 2026-10-07**
>
> DTCG value: `#362555` (`$extensions.spark.status: "unresolved"`)
> Observed Figma value (2026-10-29): `#360F57`
> No arbitration in progress. **Exclude from automatic drift reports.**
> Never correct this value automatically.
> Sources: [`tokens/themes/part-light.json`](../../tokens/themes/part-light.json) · `context/foundation-spark.md` · Figma pilot 2026-10-29

### Deprecated tokens

| Token | Status | Replacement | Verified scope | Source |
|---|---|---|---|---|
| `color.basic` | DEPRECATED 2026-10-07 | `color.support` — identical values in Part Light | Part Light only — not verified in Part Dark, Pro, Contrast | [`tokens/deprecated/aliases.json`](../../tokens/deprecated/aliases.json) |
| `color.danger` | NAMING — not a CSS token | React/Tailwind intent prop = `danger`, CSS = `--color-error` | — | [`tokens/deprecated/aliases.json`](../../tokens/deprecated/aliases.json) |

### Rebranding in progress

`ai` family — Blueberry → Mauve/Rose migration.
Web deployed. Android LEGACY (pending migration). iOS/Figma: deployment state not verified.
Full manifest: [`tokens/migrations/rebrand-2026.json`](../../tokens/migrations/rebrand-2026.json).

### Known build warning

`color.focus` namespace collision (SD v4 deep-merge) — no functional impact.
Source: [`archive/migration/phase-2-token-validation-2026-10-08.md`](../../archive/migration/phase-2-token-validation-2026-10-08.md)

---

## Sources

| Source | Type | Reference | Verif. date | Note |
|---|---|---|---|---|
| `tokens/themes/part-light.json` | Canonical DTCG | Part Light values, statuses | 2026-10-08 | Read directly |
| `tokens/themes/part-light-more-contrast.json` | Canonical DTCG | Contrast Light structure + examples | 2026-10-29 | Read directly — canonical source |
| `tokens/themes/part-dark.json` | Canonical DTCG | Part Dark structure | 2026-10-08 | Presence verified, values not read |
| `tokens/themes/part-dark-more-contrast.json` | Canonical DTCG | Contrast Dark structure | — | Presence verified, **not read** |
| `tokens/deprecated/aliases.json` | DTCG (docs) | Deprecated tokens | 2026-10-08 | Read directly |
| `tokens/migrations/rebrand-2026.json` | Migration manifest | color.ai rebranding | 2026-10-08 | Read directly |
| `context/foundation-spark.md` | Narrative — Part Light only | Resolved values + rules | 2026-10-08 | Read directly |
| `team/Foundation-spark-leboncoin.md` | Team reference | Pro + Android AI legacy | 2026-10-08 | Read directly |
| `archive/migration/token-inventory-2026-10-07.md` | Audit | Family and token count | 2026-10-07 | Read directly |
| `archive/migration/phase-2-token-validation-2026-10-08.md` | Build report | SD v4 warnings | 2026-10-08 | Read directly |
| Figma Variables pilot (`use_figma`) | Plugin API reading | Collections, modes, TOKEN_MATCH (5 families), Button bindings | 2026-10-29 | **FIGMA_EVIDENCE_NOT_VERSIONED** — JSONL session only, outside the versioned repo |
| MCP Storybook | Source of truth 1 | https://main--69d967830091f4360fd30d22.chromatic.com/ | — | Not consulted for this spec |
