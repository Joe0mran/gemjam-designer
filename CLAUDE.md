# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

GemJam AI Designer: a static, no-build jewelry configurator. A client walks through a step wizard (details → piece → style → main stone → side stones → setting → parts → plating → confirm → send), sees a live SVG preview, can open a three.js 3D product sheet, and the order is emailed to GemJam via FormSubmit. Everything is made of sterling silver 925 with white/yellow/rose gold plating. `README.md` covers deployment (GitHub Pages) and the `GJ` contact settings in `js/config.js`.

## Commands

- Run locally: `python3 -m http.server` in the repo root, then open `index.html`. There is no build step, bundler or package.json.
- Test the build rules: `node tools/audit.js [--verbose] [--n=5000]`. Exits non-zero if any design the pages offer is impossible or a step runs out of options. Takes about a minute at `--n=5000`.
- Format: `npx prettier --write "index.html" "pages/*.html" "css/*.css" "js/*.js" "tools/*.js"` (config in `.prettierrc`: width 120, single quotes).
- Syntax check a script: `node --check js/<file>.js`. There are no unit tests, and no browser is available in the usual environment, so verify logic with the audit or by loading scripts in a `vm` context with a stubbed `document` (as `tools/audit.js` does).

## Architecture

**Multi-page wizard, one shared engine.** `index.html` is step 0; each other step is its own page in `pages/` (`details`, `piece`, `style`, `main-stone`, `side-stones`, `setting`, `parts`, `plating`, `confirm`, `send`). The pages are identical shells (header, `#stepper`, `#main`, preview `<aside>`) that differ only by `<body data-page=… data-root=…>`; `confirm` and `send` additionally load `three-model.js`, `sheet.js`, the importmap and `css/sheet.css`. If you change the shell, change all 11 pages (they were generated from one template, there is no generator checked in).

**Plain scripts, one global scope, order matters.** No modules. Load order in every page: `config, drawing, data, pieces, rules, state, ui-helpers, steps, summary, render, sending, [three-model, sheet,] main`. Adding a script means adding it to every page that needs it, and to the `files` list in `tools/audit.js` if it is pure logic.

**Data flow.**
- `data.js`: catalogue (types, styles, stones, cuts, settings, parts options) and the `REG`/`lab` label registry keyed by dotted path (`'main.cut'`, `'parts.chain'`…).
- `pieces.js`: `PIECES[type]` = which counts, side-stone placements and settings each piece offers, plus wording. `PG()` returns the current piece's entry.
- `rules.js`: real-world buildability. `ALLOW[group](design)` returns the allowed values for a choice (or null = anything), `issues()` lists problems in a design, `sanitize()` clears choices that no longer fit, `engraveRule()` and `skip` helpers drive engraving and step skipping. Rules may only read choices made *earlier* in the order listed in the `ORDER` array; keep that invariant when adding a rule. `BUILD_RULES.md` documents every rule and its reason in prose and must be kept in sync when rules change.
- `steps.js`: `STEPS[]` array; each step has `n`, `page`, `r()` (returns HTML), `ok()` (validation message or `true`), optional `skip()`. Also `partGroups()` (which part pickers a piece gets) and `nextStep`/`prevStep`/`skipped` helpers.
- `state.js`: global `S` (the design), persisted to `localStorage['gj-design']`. Because Firefox/Safari do not share localStorage across `file://` pages, `nav(url)` also passes state in the URL hash (`#d=`); always navigate with `nav()`/`go()`, never set `location.href` directly.
- `ui-helpers.js`: `card()` and `chip()` build option buttons and **return `''` when `isAllowed(group, value)` is false**; this is how rules hide options, so any new picker must go through them using the right dotted group name.
- `render.js` renders the current step into `#main`, owns the global click/input handlers (`data-g` = dotted group + `data-v` value, `data-c` client field, `data-s` side field, `data-x` top-level field) and calls `sanitize(S)` after every choice. `main.js` runs on every page load: works out which page this is, redirects if the step is unreachable or skipped, then renders.
- `drawing.js` (SVG kit) and `three-model.js` / `sheet.js` (3D model and product sheet) read `S` directly; `sending.js` posts the order to FormSubmit and keeps sent refs in `sessionStorage` so reloads don't resend.

**Skipped steps.** A step's `skip()` hides it from the stepper and Next/Back (e.g. no side stones on colliers, bracelets, chokers, anklets or most tennis; metal-only styles skip all stone steps). `S.max` (furthest step reached) is advanced past skipped steps on load.

## Working on rules

When adding or changing a rule: edit `js/rules.js`, run `node tools/audit.js` (it must PASS: no impossible offered designs and no empty option lists), and update `BUILD_RULES.md`. The numeric limits are estimates, not workshop-verified.
