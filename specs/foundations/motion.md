---
foundation: motion
status: partial
dtcg_source: tokens/definitions/motion.json
verified_dtcg: 2026-10-29
verified_figma: 2026-10-29
verification_method: >-
  DTCG — direct reading of tokens/definitions/motion.json (2026-10-29).
  context/foundation-spark.md §Motion foundations (2026-10-29).
  Figma — Plugin API use_figma pilot 2026-10-29: 8 Variables collections
  enumerated (FIGMA_EVIDENCE_NOT_VERSIONED). Prototype connections not inspected.
  MCP Storybook, Android, iOS — not consulted.
---

# Foundation — Motion

> **Status:** partial
> **Canonical source:** [tokens/definitions/motion.json](https://github.com/leboncoin/spark-tokens)
> **DTCG verification:** 2026-10-29
> ⚠️ Web: DTCG_VERIFIED. iOS: no named duration token (DTCG `$description`). Android: UNVERIFIED (DTCG `$description`).

---

## Overview

Spark defines 14 motion tokens split into 2 groups: **Duration** (7 tokens)
and **Easing** (7 tokens).

**Platform scope according to the DTCG (source: `tokens/definitions/motion.json` `$description`):**
- Web: DTCG_VERIFIED — confirmed in `packages/utils/theme`
- iOS: **no named duration token** — "iOS does not implement durations as named tokens"
- Android: **UNVERIFIED** — "Android: not verified"

> This information consists of DTCG declarations. MCP Storybook, `github-spark-android`
> and `github-spark-ios` were not consulted in this spec — see §Platforms.

**Spark motion principles** (source: `context/foundation-spark.md` §Motion principles):
1. Fast and effective
2. Appealing
3. Feedback

CSS custom property confirmed on web: `--spark-animation-duration: 250ms`
Source: DTCG `$description` (`motion.duration.default`) · `context/foundation-spark.md` §Duration guidance.

Canonical values: [`tokens/definitions/motion.json`](https://github.com/leboncoin/spark-tokens)

---

## Usage

**Rules documented in the DTCG sources and `context/foundation-spark.md`:**

- `450ms`: value **not confirmed** in the sources consulted — DO_NOT_USE_WITHOUT_VERIFICATION.
  Source: DTCG `$description` · `context/foundation-spark.md` §Duration guidance.
- `short` / `medium` / `long` buckets: nomenclature **not confirmed** in the sources consulted — DO_NOT_USE_WITHOUT_VERIFICATION.
  Source: DTCG `$description` · `context/foundation-spark.md` §Duration guidance.
- Do not map a duration to a component unless its motion is explicitly documented.
  Source: `context/foundation-spark.md` §Duration guidance.
- For easing curves: use the **CSS names** first (`ease-standard`…) —
  only use raw `cubicBezier` values as a last resort.
  Source: DTCG `$description` `motion.easing`.

**Observed motion events** (historical source: `context/foundation-spark.md` §Motion events — GENERATED B13):

`after-delay` · `on-click` · `on-scroll` · `on-drag` · `while-hovering` ·
`while-pressing` · `mouse-enter` · `mouse-leave` · `mouse-down` · `mouse-up`

> These triggers are **observed examples** in `context/foundation-spark.md`.
> They do not constitute universal behaviors or a component API.
> Do not assume a component uses all of them without confirmation from its own spec.

---

## Tokens

**DTCG total: 14 tokens** (7 duration + 7 easing)

Canonical source: [`tokens/definitions/motion.json`](https://github.com/leboncoin/spark-tokens) ·
verification 2026-10-29

### Duration — 7 tokens

| DTCG token | Value | Target animation (DTCG `$description`) |
|---|---|---|
| `motion.duration.default` | 250ms | `--spark-animation-duration` — default value |
| `motion.duration.scale-rotate` | 150ms | Scale and rotate |
| `motion.duration.slide-out` | 250ms | Slide out and fade |
| `motion.duration.fade` | 250ms | Fade |
| `motion.duration.slide-in` | 400ms | Slide in |
| `motion.duration.shake` | 500ms | Shake |
| `motion.duration.ping` | 650ms | Ping |

> Durations DTCG_VERIFIED on web only. iOS and Android: see §Platforms.

### Easing — 7 tokens

DTCG names: `motion.easing.standard`, `.decelerate`, `.accelerate`, `.linear`,
`.standard-back`, `.decelerate-back`, `.accelerate-back`

Corresponding CSS names (source: DTCG `$description`):
`ease-standard` · `ease-decelerate` · `ease-accelerate` · `ease-linear` ·
`ease-standard-back` · `ease-decelerate-back` · `ease-accelerate-back`

Exact `cubicBezier` values: in [`tokens/definitions/motion.json`](https://github.com/leboncoin/spark-tokens).

> Use the CSS names first — raw values only if necessary.
> Source: DTCG `$description` `motion.easing`.

---

## Animation patterns (ZH Motion 6553422)

ZH documents 6 implemented functional patterns. Source: ZH Motion page 6553422 (2026-10-30).

| Pattern | Animated property | Recommended easing |
|---|---|---|
| **Fade In/Out** | Opacity 0→1 / 1→0 | `ease-standard` / `ease-decelerate` / `ease-accelerate` / `ease-linear` |
| **Slide In/Out** | X or Y position from/to outside the parent | `ease-standard` / `ease-decelerate` / `ease-accelerate` + `-back` variants |
| **Scale In/Out** | Scale 0→1 / 1→0 (X, Y or both axes) | Same options as Slide |
| **Pulse** *(web only)* | Scale 1→2 + Opacity 0→1 | `ease-standard` · Recommended duration: 650ms · 3× or infinite |
| **Rotate** | Rotation in degrees (pos. or neg.) | Same options as Slide |
| **Shake X/Y** | X position (left-right) or Y (up-down) | Recommended duration: 500ms · Intensity: 4 (4% of the element size) |

> Patterns in progress: **HeartBeat** and **Bounce** marked "to be done" in ZH.
> Durations of each pattern → use the DTCG `motion.duration.*` tokens documented in §Tokens.

---

## Accessibility motion (ZH Motion 6553422)

ZH documents 3 WCAG criteria applicable to animations.

### WCAG SC 2.2.2 — Pause, Stop, Hide

Any animation that (1) starts automatically, (2) lasts more than 5 seconds and (3) is displayed alongside other content must be able to be paused or stopped.

**Spark rules:**
- Decorative animations ≤ 5 seconds
- Control button if necessary — Play/Pause icon (mobile) or full label on large screens
  - "Pause the animation" (playing) / "Play the animation" (paused)
  - Positioned at the bottom right of the animation area
  - Minimum touch size: 44×44px

### WCAG SC 2.3.3 — Animation from Interactions

Animations triggered by interaction can be disabled unless essential.

**Spark rules:**
- Assess the "essential" value of each animation
- Provide a "reduced motion" version for each UI animation
- Provide a static image for custom animations (or freeze on the last frame)
- CSS: implement `prefers-reduced-motion`

### WCAG SC 2.3.1 — Three Flashes or Below Threshold

No more than 3 flashes per second.

**Spark rules:**
- Avoid flashes in animations
- Stop blinking animations after a short delay
- Always test in the real context (full page)

> ⚠️ These rules come from ZH (2026-10-30). Implementation in Spark components to be verified via Storybook.

---

## Figma

Animations in Figma go through **Prototype connections** (transitions, interactions) —
entities distinct from Figma Variables.

The 2026-10-29 pilot enumerated the 8 Variables collections of the DS Spark file
(`NsGfE3UnbhEyAPpVf3B60P`). No dedicated Motion, Duration or Easing collection
was observed among the eight Variables collections enumerated during this pilot.

> ⚠️ **FIGMA_EVIDENCE_NOT_VERSIONED** — The pilot results are documented
> in the JSONL session transcript only (outside the versioned repo).

> ⚠️ **Prototype connections: NOT_VERIFIED.**
> The absence of a motion Variables collection does not rule out the existence of motion
> in the Figma file via other mechanisms (Prototype connections, effect styles).
> These mechanisms were not inspected in the 2026-10-29 pilot.

---

## Platforms

| Aspect | Web | Android | iOS |
|---|---|---|---|
| Duration tokens (7) | DTCG_VERIFIED — `packages/utils/theme` (DTCG `$description`) | UNVERIFIED — DTCG `$description`: "not verified" | UNVERIFIED — "iOS does not implement durations as named tokens" (DTCG `$description`) |
| Easing tokens (7) | DTCG_VERIFIED — CSS names (DTCG `$description`) | UNVERIFIED | UNVERIFIED |
| `--spark-animation-duration` | 250ms — DTCG `$description` | N/A | N/A |

> ⚠️ The information in this table comes from the DTCG (`tokens/definitions/motion.json`
> `$description`). MCP Storybook, `github-spark-android` and `github-spark-ios`
> were not consulted — the native implementation was not audited directly
> in this spec.

> The absence of named tokens on iOS does not mean the absence of motion —
> the mobile implementation may use an architecture different from the DTCG.

---

## Accessibility

NOT_VERIFIED — no motion-specific accessibility requirement
(e.g. `prefers-reduced-motion`) verified in the sources consulted for this foundation.

> Do not derive motion accessibility rules from generic sources not verified
> in the Spark repos.

---

## Governance

### Rules documented in the DTCG sources

These rules are declarations from `tokens/definitions/motion.json` and
`context/foundation-spark.md`. They are qualified NON_CONFIRMED in the sources —
do not use them without prior verification.

| Rule | Qualification | Source |
|---|---|---|
| `450ms` — value absent from the DTCG | DO_NOT_USE_WITHOUT_VERIFICATION | DTCG `$description` · `context/foundation-spark.md` §Duration guidance |
| `short` / `medium` / `long` buckets — nomenclature absent from the DTCG | DO_NOT_USE_WITHOUT_VERIFICATION | DTCG `$description` · `context/foundation-spark.md` §Duration guidance |
| Duration mapped to a component without motion documentation | Do not apply | `context/foundation-spark.md` §Duration guidance |

NOT_DOCUMENTED — no formal DS Owner decision (FROZEN, DEPRECATED) identified
in the sources consulted as of 2026-10-29.

---

## Sources

| Source | Type | Verif. date | Note |
|---|---|---|---|
| `tokens/definitions/motion.json` | Canonical DTCG | 2026-10-29 | Read directly |
| `context/foundation-spark.md` §Motion | Narrative | 2026-10-29 | Read directly (GENERATED + MANUAL_POST) |
| Figma Variables pilot (`use_figma`) | Plugin API | 2026-10-29 | FIGMA_EVIDENCE_NOT_VERSIONED — 8 collections enumerated, no motion collection |
| MCP Storybook | Truth source 1 | — | Not consulted |
| `github-spark-android` | Truth source 2 | — | Not consulted — Android UNVERIFIED (DTCG `$description`) |
| `github-spark-ios` | Truth source 3 | — | Not consulted — iOS UNVERIFIED (DTCG `$description`) |
