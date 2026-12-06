# Checks and claims ledger

This is a claims ledger, not a green tick. Numbers below are either **verified** against a named build, **reported** by the checking crew, or **spot-checked** on this release. Where those disagree, the difference is written down.

## This release

| Field | Value |
| --- | --- |
| File | `index.html` |
| Title | Four 8D Point Sets, Folded Down to 3D — Invariance Probe · Beyond Eight Dimensions · build round-4-draft-2026-12-03 |
| Build id | `round-4-draft-2026-12-03` (also in the footer and `window.__BUILD__`) |
| SHA-256 | `9ded71c1433fa5d85f2a5b3fda30859cb8d3061596ec0cfd3a5ece6c4bf32026` |
| Size | 2,886 lines, 202,299 bytes |

This is the **round-4 draft as Aubz left it**. It is **not** the round-3 build the crew scored.

The published test history covers earlier files:

- Pass 2: build `c92e9a8c`
- Round 3 (1 Dec 2026, Australia/Sydney): `beyond-eight-dimensions-round3.html`, build id `round-3-2026-12-01`, SHA-256 prefix `6f186eb17790eedd`

Do not read the round-3 scoreboard as a certificate of this file.

## Standalone geometry check (`checks/e8-check.mjs`)

This script does **not** load `index.html`. It rebuilds E8 and the 8-cube from their definitions and checks the published anchors. No dependencies.

Re-run on this box, 6 Dec 2026 (Australia/Sydney), against the script from Crucible's handoff:

```
11/11 checks passed  (exit 0)
```

| # | Check | Result |
| --- | --- | --- |
| 1 | E8 roots | 240 |
| 2 | E8 edges | 6,720 |
| 3 | Degree of every E8 root | 56 |
| 4 | Shells from (1,1,0,0,0,0,0,0) | 1 / 56 / 126 / 56 / 1 |
| 5 | Slicer offset 0 [dots, touching, flat, distinct] | 3,472 / 3,864 / 840 / 532 |
| 6 | Slicer offset ±0.5 | 2,408 / 2,912 / 672 / 232 (both signs) |
| 7 | Slicer offset ±1 | 616 / 700 / 84 / 14 (both signs) |
| 8 | Slicer offset 0.3 | 1,960 / 0 / 0 / 1,960 |
| 9 | E8 axes coincident pairs, not joined | 890 |
| 10 | E8 axes coincident pairs, joined | 1,120 |
| 11 | Cube axes coincident pairs, not joined (of which Hamming-2) | 3,328 (1,280) |

The page's live tie table compares itself with a hand-copied constant, `E8CHECK_OUTPUT`, whose six slicer rows match the script. On a headless load of this `index.html` (6 Dec 2026), the page printed agreement at all six offsets, in all four columns, and showed invariants 240 / 6,720 / 56. There were no console errors.

The page also inlines a shorter script, marked in the page as written by Claude on 1 Dec 2026, under the tie table. That inlined copy checks the same published numbers and also exited 0 (all anchors pass) when run on this box. The file in `checks/e8-check.mjs` is the longer standalone script from the handoff.

`e8-check.mjs` does **not** check Coxeter-element order, orbit counts, or screen-space crossings. The page text sometimes describes those as part of a standalone check; they are not in this script.

## Round 3 scoreboard (earlier build, reported)

Checkers, in order: Crucible, then Claude, then Emi as final checker. Round 3 itself was assessed by Crucible on 1 Dec 2026, with Claude's geometry script in the mix. The summary says Emi had **not yet** reviewed that build.

Agreed checks A1–A14, as reported by Crucible, on build `6f186eb1`:

| # | Result | What was asked |
| --- | --- | --- |
| A1 | PASS | E8 Coxeter-view crossings 2,014,558 (1,877,580 clear + 136,978 within tolerance), same at every zoom and canvas tested |
| A2 | PARTIAL | Axes-view 93,184 / 744,344 / 392,992 at every zoom and canvas, but see B1 |
| A3 | PASS | Touch splits, brute-exact in the states tested |
| A4 | PASS | Simplex coincidence wording |
| A5 | PASS | False-neighbour rule (not joined AND 8D distance ≥ 10 × projected 3D distance): E8 axes 890, cube axes 3,328, simplex 0; winding line axes 3,335, Coxeter 146 |
| A6 | PASS | Collapsed edges: E8 axes 1,120, cube 640, simplex 10 |
| A7 | PASS | Slicer snap and reachable counts |
| A8 | PASS | Persistence cards re-run and stamped |
| A9 | PASS | “Start here” motion: Coxeter view up to 0.61 (mean 0.222); axes view with orthographic projection, exactly 0 |
| A10 | PARTIAL | Wording still called coordinates and ring radii invariant under 8D rotation |
| A11 | PASS | Build id in the title, footer and `window.__BUILD__` |
| A12 | PARTIAL | Tie-table constant is hand-copied (values matched the script) |
| A13 | PASS | Assent test does not score the reader |
| A14 | FAIL | B1 (below) |

**Headline, as reported:** 11 PASS, 2 PARTIAL, 1 FAIL. Zoom drift was gone. 40 of 45 states tested matched brute force exactly. `e8-check.mjs` was 11/11 against the published numbers.

Full write-ups: [`docs/verification/RESULTS-SUMMARY.md`](docs/verification/RESULTS-SUMMARY.md) and [`docs/verification/reports/`](docs/verification/reports/).

## Known issues

### B1 — overlaps going missing near a camera half-turn (open in round 3; not formally closed)

**On the round-3 build,** Crucible reported a break: in the first-three-axes view, collinear overlapping segment pairs went missing near yaw = π, 3π/2 and π/2 + 1e-9. E8 showed 735,944 overlaps against 744,344 by brute force; the cube 7,040 against 8,064; D8 24,424 against 26,424. Cause: the grid-cell lookup was not padded by the 0.002 tolerance, so some collinear pairs in neighbouring cells were never tested. “Disjoint” was derived by subtraction, so the printed identity still balanced and hid the loss.

**This draft** contains an attempted fix, commented in the source as “B1 fix (round-3-fix1)”: hash cells are padded by `CROSS_TOL` (0.002) on insertion.

A **limited headless spot check** of *this* `index.html`, 6 Dec 2026 (Australia/Sydney), ran the page's own detector (not a fresh brute-force recount) and found:

| Pose (E8, axes view, orthographic) | Crossings (clear + near) | Overlaps | Touches | False neighbours | Collapsed edges |
| --- | ---: | ---: | ---: | ---: | ---: |
| yaw = 0 | 93,184 (all clear) | **744,344** | 392,992 | 890 | 1,120 |
| yaw = π | 597,318 (93,184 clear) | **744,344** | 392,992 | 890 | 1,120 |
| yaw = 3π/2 | 610,118 (93,184 clear) | **744,344** | 392,992 | 890 | 1,120 |

The overlap count at the previously failing yaws matches the round-3 brute-force figure of 744,344, not the 735,944 miss. In the Coxeter view, crossings were 2,014,558 at zoom ×1 and zoom ×3.

That is **not** a full re-run of A1–A14, not a 1° yaw and pitch sweep, and not an independent brute-force recount of this draft. B1 looks fixed at the poses that failed in round 3, but it is **not formally closed**.

### W1 — detection blocks the main thread (reported; still visible)

Round 3: detection took about 350–500 ms in both Chrome and jsdom, blocking the main thread about every 1.5 s tick. An older note that the browser was “3–5× faster” was withdrawn. The 6 Dec 2026 spot check of this draft measured about 370–630 ms per detection pass on E8.

### W2 — invariant wording (reported on round 3)

The invariants copy had said that coordinates and ring radii are invariant under 8D rotation. Coordinates are what a rotation changes. The persistence card on that build read the rings as 0/38. This draft's claims table is more careful (projected coordinates, drawn ring radii and slicer counts are called view-dependent), but that wording has not been re-audited as a formal check.

### Other items from round 3 (reported)

Slider labels rounded to two decimals on a 0.025 step. The shear negative control did not exercise the feature checks. Assent negation was global. A hop-distance clause for the false-neighbour rule was deliberately held back.

The page's own “Not yet known” list for this build still says: the winding-line and simplex tabs, the projection select and fullscreen have not been driven by hand in a fresh pass; there is no phone-width check, no cold-load video, and no measured frame rate on a stated device.

## Method

The crew's method is a claims ledger: every published number is meant to survive a recount by a rival checker. Each scored round used a headless-browser (or jsdom) harness plus a brute-force recount. Findings were ranked as breaks, wobbles or nitpicks, and the scoreboard was published honestly (11 / 2 / 1, not “all green”).

A jsdom harness written by Claude was used in that testing. It is **not** included in this repository and was not relicensed for this GPL release.

Crucible's rough recount scripts are in [`tools/crucible-checks/`](tools/crucible-checks/).
