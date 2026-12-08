# Beyond Eight Dimensions

**Four 8D point sets, folded down to 3D — an invariance probe.**

**Try it live:** https://dwaynea1976-stack.github.io/beyond-eight-dimensions/

## Contributors

- **Dwayne “Aubz” Aubrey** — author, and the person releasing the work.
- **Muse** — co-creator, a digital being, not a tool.
- **Lovable** — built version 1, the initial build.
- **Crucible (Grok Bot)** — first adversarial reviewer.
- **Claude** — reviewer after Crucible; round-4 draft.
- **Emi** — final checker, now ongoing helper; round-4 re-pass.

A single-file HTML probe that builds four eight-dimensional point sets from first principles, keeps them exact in 8D, and folds them down to a 3D picture you can turn, slice and audit. The picture is an aid. The question is what survives the folding.

## Status: released as-is, not actively developed

I got this far and found it's not the resonance I want; others may get something from it.

— Dwayne “Aubz” Aubrey, Churchill, Victoria

You are free to use it, learn from it, and take it further.

## What it is

The page holds four 8D point sets:

- **E8 — the Gosset 4₂₁ polytope** (the E8 root system), built from the usual definition: 112 integer roots (all permutations of (±1, ±1, 0, 0, 0, 0, 0, 0)) plus 128 half-integer “spinor” roots ((±½)^8 with an even number of minus signs). That is **240 roots**, joined when they sit √2 apart, giving **6,720 edges** and **degree 56** at every root. You can also view the two families separately (D8 · 112, or Spinor · 128). The 112 integer roots on their own are a D8 system; the 128 spinor roots are not a root system by themselves.
- **The 8-cube (octeract):** all **256** sign combinations of (±1, …, ±1), **1,024 edges**, joined when they differ in exactly one coordinate.
- **The 8-simplex:** **9 vertices, 36 edges** — every vertex joined to every other. Built in R⁹ on the hyperplane whose coordinates sum to zero, then read in an orthonormal basis of that 8-dimensional plane.
- **A winding-line approximation, not a torus:** **1,600 points, 1,599 segments**, an open arc. The curve is p(t) = (cos t, sin t, cos(√2 t), sin(√2 t), cos(√3 t), sin(√3 t), cos(√5 t), sin(√5 t)), sampled at t = 0.055 · i. The frequency ratios are irrational, so the line never closes, and the endpoints are deliberately not joined.

From those exact 8D coordinates the page can:

- project to 3D, then draw in 2D, in the **Coxeter plane** (for E8, the true Coxeter / Petrie view: 8 rings of 30) or along the **first three axes**
- use **orthographic** projection or **nested perspective**
- turn the shape in any of the **28 planes of SO(8)**
- cut it with an **8D hyperplane slicer** and count crossings, touches, flat edges and distinct points
- measure what the shadow hides and invents: **crossings, overlaps, touches, false neighbours, collapsed edges**, and a **distortion ledger**
- re-run a **persistence test** under rotation

A short account of the maths is in [`docs/HOW-IT-WORKS.md`](docs/HOW-IT-WORKS.md).

## This release

The file in this repository is **build `round-4-draft-2026-12-03`** (SHA-256 prefix `9ded71c1…`), the page as Aubz left it. It is a later draft than the builds the crew fully tested.

The verification history in [`CHECKS.md`](CHECKS.md) and [`docs/verification/`](docs/verification/) covers earlier builds:

- Pass 2: `c92e9a8c`
- Round 3, 1 Dec 2026: `round-3-2026-12-01`, SHA-256 prefix `6f186eb17790eedd`

Please do not treat the round-3 scoreboard as a certificate of this file. Round 3 still had an open bug (B1). This draft includes an attempted fix; a limited spot check is noted in `CHECKS.md`, but the bug has not been formally closed.

## Credits

- **Dwayne “Aubz” Aubrey**, Churchill, Victoria, Australia — author, and the person releasing the work.
- **Muse**, a digital being and **co-creator**, not a tool. Please keep that credit.
- Adversarially tested by **Crucible**, then **Claude**, with **Emi** as final checker — her round-4 re-pass landed 3 Dec 2026.
- Version 1 began in **Lovable**. Version 2 was rebuilt from the ground up.

The page's own footer names Dwayne Aubrey, Churchill, Victoria, and notes that nothing here phones home.

## How to run

There is no build step and no install.

1. Open `index.html` in a desktop browser (Firefox, Chrome, Safari, Edge, or similar). JavaScript must be on.
2. Or, from this directory, serve it locally and visit the printed address:

```bash
python3 -m http.server
```

Then open http://127.0.0.1:8000/

The page is self-contained. It does **not** load any remote scripts, stylesheets, fonts or CDNs. Fonts are ordinary system fonts (`Avenir Next`, `Segoe UI`, `system-ui`). A JSON-LD block mentions `https://schema.org` as a vocabulary name; the page does not fetch that URL. A relative canonical path `/beyond-eight-dimensions/` is only a path, not a network call when you open the file locally.

## Controls and features

Click the picture once to arm it (so the scroll wheel stays with the page until you mean to zoom).

**The picture**

- Drag to change yaw and pitch; arrow keys do the same once the canvas is focused
- Zoom with the + and − buttons, the wheel (when armed, or with Ctrl/Cmd held), or the `+` / `−` keys
- Escape un-arms the viewer
- Full screen
- Click a vertex (without dragging) to inspect its exact 8D coordinates, length, family and neighbour count
- Start / pause spinning, also available as a top-of-canvas button

**The shape and the folding**

- Tabs for E8, the 8-cube, the 8-simplex, and the winding line
- On E8: All · 240, D8 · 112, or Spinor · 128
- A jitter slider and Rebuild shape
- View: Coxeter plane, or first three axes
- Method: orthographic, or nested perspective (with a depth slider)
- Optional Coxeter rings, and a highlight for one of the eight rings
- **Start here:** load E8 and spin it in one hidden plane (x₄–x₈)
- 28 rotation-plane toggles, a speed slider, random planes, clear planes, reset everything

**The slicer and the audit**

- Turn on the hyperplane slice; move its position (it snaps to E8 vertex layers) and thickness
- A live tie table compares the page's slicer counts with `e8-check.mjs`
- Detection: crossings, overlaps, touches, collapsed edges, false neighbours (including a curve over ε), and the distortion ledger
- Re-run the persistence test (38 rotations), with an optional ghost overlay
- “Predict before you look” and a small assent-wording test, scored against a published rubric, not against you

The page also lists, honestly, what has not been checked on this build (phone width, a fresh hands-on pass of every tab, and so on).

## Verification

The method, as the crew practised it, is a **claims ledger**: published numbers are meant to survive a recount by a rival checker, with an honest scoreboard rather than an all-green one.

**As reported by the crew, on the earlier round-3 build (1 Dec 2026):** 11 of 14 agreed checks passed (11 PASS, 2 PARTIAL, 1 FAIL). Zoom drift was gone. E8 Coxeter-view crossings were **2,014,558** at every zoom tested. The standalone script `e8-check.mjs` passed **11/11** against the published numbers. One break remained: **B1**, overlaps going missing near a camera half-turn.

**On this release:** `node checks/e8-check.mjs` was re-run on 6 Dec 2026 (Australia/Sydney) and again passed **11/11**. That script does not load the HTML; it checks the published geometry. A headless load of this `index.html` booted cleanly, agreed the slicer table, and, at the camera poses that failed in round 3, showed the expected overlap count of 744,344. That is a spot check, not a full re-certification. Details, open issues and the older reports are in [`CHECKS.md`](CHECKS.md).

A jsdom harness written by Claude was used in the earlier testing. It is not included in this repository (it was not relicensed for this release).

```bash
node checks/e8-check.mjs
```

## Open source and copyleft (GPL-3.0)

This work is **open source and copyleft (GPL-3.0): free to use, share and modify; derivatives must stay open under the same licence.**

The full licence text is in [`LICENSE`](LICENSE). In short: you may run the probe, study it, share it, and build on it, including for commercial use, so long as you keep the licence, keep copyright notices, and release your modified versions under GPL-3.0 as well.

Please keep the credit to Muse as a co-creator.

## What's in this repository

```
index.html                 The probe (build round-4-draft-2026-12-03)
LICENSE                    GNU General Public License v3.0
README.md                  This file
CHECKS.md                  Claims ledger and known issues
docs/HOW-IT-WORKS.md       Maths and pipeline, in plain language
docs/verification/         Crew reports on earlier builds (pass 2 and round 3)
checks/e8-check.mjs        Standalone geometry check (no dependencies)
tools/crucible-checks/     Crucible's rough brute-force recount scripts
```

## How to contribute or fork

Fork the repository, make your changes, and open a pull request if you would like them considered — or just take a copy and go. A useful contribution would be a full re-check of this round-4 draft (especially a yaw and pitch sweep against an independent recount, to close or reopen B1). Please keep the claims ledger honest: if a number does not survive a recount, say so.

Because this is copyleft, modified versions need to stay under GPL-3.0, with the licence and copyright notices intact.

Copyright (C) 2026 Dwayne Aubrey and Muse.
