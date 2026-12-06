# Crucible — Stress-test pass 1: *Beyond Eight Dimensions* (v2, invariance-probe reframe)

**Build under test:** `Four 8D Point Sets, Folded Down to 3D — Invariance Probe · Beyond Eight Dimensions` (page title). **The page carries no version string.** Build ID used here: SHA-256 prefix `b4971705540cdb9f`, single file, 112,598 bytes, 1,744 lines.
**Authors:** Dwayne "Aubz" Aubrey and Muse (co-creator). Reviewed by Crucible, 26 Nov 2026 (AEDT).
**Modules in the registry:** shapes `E8 — Gosset 4₂₁`, `8-Cube — Octeract`, `8-Simplex`, `Winding-line approximation (not a torus)`; projections `Coxeter plane`, `First three axes`, `Orthographic`, `Nested perspective`; tools `Hyperplane slice`, `Vertex inspector`, `SO(8) plane grid`, `Shadow-Collision Count`, `Distortion Ledger`, `Persistence classification`.
**Status:** work in progress. Muse's 8-pressure-point edit was still in progress, and the 3 loose threads (zoom tolerance, flat edges, match rule) are booked for a later polish pass. Anything not built yet is listed under **Pending**, not counted as a failure. A finding is something built wrong, or a claim on the page the code doesn't back.

**How it was checked:** I read all of the code. I wrote an independent Python/numpy check from scratch (my own root build, plus a *different* simple-root basis, Bourbaki's, for the Coxeter element). I loaded the page in headless Chrome through Playwright, dark scheme, 1400×1000 viewport, canvas 848×560. I pulled the page's own geometry (`screenPts`, `state`) and recounted it by brute force over all edge pairs. Scripts: `/workspace/b8d/verify/{indep.py, slicer.py, slrot.py, brute.py, perspdot.py}` and `/workspace/b8d/probe{1..5}.mjs`. Raw output: `verify/out1.json`, `verify/out2.json`, `verify/probe2.log`. Screenshots: `/workspace/b8d/shots/`. Console errors and page errors across every run: **none**.

---

## 1. Summary

The maths core is solid. Every regression anchor holds, both in my own script and on the page. The slicer reproduces Muse's 448 / 3,864 at offset 0 exactly, and I worked out which definitions produce them. Rotation can't drift. The collision counter agrees with brute force to the last digit.

The **detection layer** is where it leaks, and that layer is now the whole point of the tool. Four things break it:

1. **The Distortion Ledger reports stretching under orthographic projection.** That is the exact condition the agreed spec calls a bug. The cause is a hidden ×1.9 display factor that never cancels. The opening view says "Median edge keeps 100% of its true length", on a picture that throws away 5 of 8 dimensions.
2. **"False neighbour" is defined as "8D distance > 2.0", a fixed number, not as "not joined in 8D".** On the 8-simplex, where every pair *is* joined, the page counts **10 false neighbours that 8D denies**. On the 8-cube it misses 1,280 exactly coincident non-neighbour pairs.
3. **The page labels slicer intersections "Invariant", and they aren't.** Rotating 20° changes the count from 1,960 to 2,080.
4. **The tie rule on the page contradicts the agreed one.** The page draws no dot when an endpoint sits on the plane. The agreed rule counts it once. At offset 0 that is 448 versus 3,472. On top of that, the agreed tie-test offsets (±0.5, ±1.0) **can't hit a vertex on the page** because of the ×1.05 display scale.

None of this is a reason to despair. Every one has a clean fix and a test that pins it down.

---

## 2. What held up (brief)

| Check | Independent script | Page shows | Verdict |
|---|---|---|---|
| Roots 240 = 112 + 128 (even minus signs) | 240 / 112 / 128 | 240 | ✅ |
| Degree under inner product = 1 | 56 for all roots | 56 | ✅ |
| Edges | 6,720 | 6,720 | ✅ |
| Distinct root distances | √2, 2, √6, √8 | n/a | (used below) |
| Coxeter order | 30 (exponents 1,7,11,13,17,19,23,29) | "order 30" | ✅ |
| Orbits | 8 × 30 | "8 rings × 30", total 240 | ✅ |
| Orbit step | 12° (11.9999999999999 to 12.0000000000002) | "12° · max deviation 8.5e-14°" | ✅ |
| Ring radii (raw units) | 0.238235, 0.385473, 0.473861, 0.572925, 0.704294, 0.766723, 0.927011, 1.139572 (different simple-root basis) | 0.238 … 1.140, all 8 match to 3 dp | ✅ |
| Roots on the cut plane at 0 | 84 (21 position pairs × 4 signs) | "84 of 240 points lit" | ✅ |
| Strict slicer crossings at 0 | 448 | 448 | ✅ |
| Muse's "3,864 touching" | = 3,024 edges with exactly one endpoint on the plane + 840 edges lying flat in it (84 roots × 20 in-plane neighbours ÷ 2). 448 + 3,864 + 2 × 1,204 = 6,720 | n/a | ✅ definitions found |
| Worked test vector at 0.30 | edge A→B exists, f = 5/7, one dot, A unlit, B lit; 1,960 dots in total | 1,960 dots, 148 lit | ✅ |
| 8-cube / 8-simplex / winding line | 256 / 1,024 / deg 8 · 9 / 36 / deg 8 · 1,600 / 1,599 / deg 1–2 | same | ✅ |
| Winding line "≈14 turns" | 1,599 × 0.055 / 2π = 13.997 | n/a | ✅ |
| Collision count vs brute force (Coxeter view, at rest) | 2,018,881 proper crossings | 2,018,881 | ✅ (but see W1) |
| False-neighbour count vs brute force, *page's own definition* | 80 | 80 | ✅ (the definition is the problem, see B2) |
| Rotation drift | R is rebuilt from the 28 angles every frame, never accumulated. After 22 s of spinning at 2×: ‖RᵀR − I‖_F = 7.8e-16, det = 1.0000000000000009. With every angle forced to ~1e6 rad: 8.3e-16, det 0.9999999999999999 | n/a | ✅ cannot drift |
| Ring gating | Reads actual angles. Rings come back at exactly 2π and at 1000 turns + 1e-7 rad (tolerance 1e-6), and hide with the blocker named when 9 planes spin | n/a | ✅ |
| Zoom guard | The first click only arms, the second click picks (vertex #6 = (−1,0,1,0,0,0,0,0), length 1.414, neighbours 56) | n/a | ✅ |
| Bad slider input (`"abc"`, 99, −5, 0) | Clamped by the range element; labels stay in sync | n/a | ✅ |
| Honesty box, "Not yet known" list, "winding line is not a torus" | Accurate, and says plainly what it hasn't checked | n/a | ✅ good practice |

---

## 3. Findings

### Breaks it

**B1. The Distortion Ledger stretches edges under "orthographic". The agreed spec calls that a bug, and here it is the default view.**
- *Fault:* `projCoxeter` returns `(x·1.9, y·1.9, z·depth·1.9)`. The ledger takes the ratio |p3| / |rot| using those outputs. The code comment says "the display scale cancels". `sh.scale` does cancel. The **1.9 does not**, and neither does the anisotropic `depth` factor. So the Coxeter "orthographic" fold is not an orthogonal projection, and ratios can exceed 1.
- *Evidence:* opening state (E8, Coxeter, ortho, depth 0.55). The page reads: "**Median edge keeps 100% of its true length** · mean 96% · 392 of 6,720 shrunk below half · **2,408 stretched beyond 1.10×**." Brute force on the page's own coordinates: max ratio 1.588, and 3,304 edges with ratio > 1. At depth 1 the median is **111%** (3,416 stretched). The simplex in the Coxeter view: median 101%. The "First three axes" view is correct (max 1.000, 0 stretched).
- *Expected:* every ratio in [0, 1]. There is also an exact self-test. For E8, the 8-cube and the 8-simplex, edge vectors form a spherical 2-design, so **the mean of r² over all edges is exactly 3/8 = 0.375 for ANY orthogonal 3D projection, at ANY rotation**. Measured: axes view 0.375 ✅. Coxeter view **1.039**, which is 3.61 × (2 + 0.55²)/8, the 1.9 factor showing through.
- *Why it matters:* the ledger is the tool's headline honesty instrument, and it currently tells a user that the Petrie picture keeps edge lengths. It does the opposite of its job, on the opening screen.
- *Fix direction:* compute the ledger from the unscaled orthonormal projection (U, V, W at depth 1). Treat depth and 1.9 as drawing-only. If depth < 1 is kept, label it as a further squash. Add the 3/8 identity and "max ≤ 1 in ortho" as live self-tests that turn red.

**B2. "False neighbour" uses a fixed 8D distance (> 2.0 in scaled units), not "not joined in 8D". It flags true neighbours and misses false ones, and how depends on the shape.**
- *Fault:* `d8 > 4.0` (squared) against `rot`, which includes each shape's display scale (E8 ×1.05, cube ×0.62, simplex ×2.0). For E8 it happens to equal "non-neighbour" (the nearest non-neighbour distance is 2 × 1.05 = 2.1). For the other shapes it doesn't.
- *Evidence:*
  - **8-simplex, First three axes view:** the page shows "**10** vertex pairs close in 3D, far apart in 8D — false neighbours", and in its note "10 false neighbours the picture asserts and 8D denies" (shot `13-simplex-axes-detection.png`). Every simplex pair is an 8D edge (36 of 36), so the correct count is **0**. Brute force: all 10 are exactly coincident pairs that are true neighbours. The page calls the simplex "a good calibration object". It fails calibration.
  - **8-cube, First three axes view:** the page counts 2,048. That is pairs at Hamming distance ≥ 3 (2√3 × 0.62 = 2.15 > 2.0). Brute force finds **3,328** non-neighbour pairs within 0.35, all exactly coincident: 2,048 + **1,280 Hamming-2 pairs the page silently skips** (2√2 × 0.62 = 1.75 < 2.0).
  - The card text even explains the threshold with E8's numbers ("whose widest separation is about 2.97") while showing the cube or simplex.
- *Expected (Muse's own Q1 definition):* "pairs of roots that are not neighbours in 8D" means not in the edge set.
- *Fix direction:* test `!isEdge(i,j)` against the adjacency already built. Report a "far in 8D" breakdown by true distance class separately if wanted. Regression test: simplex = 0 false neighbours in every view; cube axes view = 3,328 at ε = 0.35, page units.

**B3. Slicer intersections are labelled "Invariant", and rotation changes them.**
- *Fault:* the Persistence card lists "Slicer intersections, computed in 8D before projection — **Invariant**". The invariants panel says items marked invariant "do not change under any 8D rotation or slicing". The honesty box lists "the slicer intersections" alongside the coordinates and counts as "what is true". In the code, the cut is `x₈′ = offset` in *rotated* coordinates, so the count depends on the rotation, as it should.
- *Evidence:* E8, offset 0.30, half-thickness 0.35, rotating only in plane x1–x8 (the page's own counts and mine agree at every angle): 0° → **1,960** · 10° → 1,960 · 20° → **2,080** · 45° → **1,568** (mine: 30° → 1,600, 60° → 1,600). The same happens in x4–x8. Lit points: 148 → 136 → 105 → 126. Shot `09-invariants-slicer-after-45deg.png`.
- *Why it matters:* the probe's whole lesson is "trust what persists". Here it marks a cut-dependent number as persistent. That is the exact mistake it exists to train out of people. The true claim is narrower: slicer counts are **projection-independent** (camera, fold method and depth don't touch them) but **rotation- and offset-dependent**.
- *Fix direction:* add a third badge, something like "Fold-independent (depends on rotation and cut)". Apply the same care to "Coxeter rings… Invariant (in the unrotated Coxeter folding)". By the card's own definition ("present in every folding") that is self-contradictory. The *orbit structure* of the Coxeter element is invariant. The *drawn circles* are view-dependent, as Muse herself said in Q1.

**B4. The tie rule on the page contradicts the agreed one, and the agreed test offsets can't produce a tie on the page.**
- *Fault (a):* the page publishes and implements "an edge with an endpoint exactly on the cut plane draws **no** crossing dot" (strict sign change). The agreed rule, from round 2 and the pressure points, is "endpoint on plane counts once; both endpoints on plane count zero". This may just be the in-flight edit, but right now the page's published rule and the team's agreed rule disagree, and they give very different counts.
- *Evidence (a):* E8 at offset 0: page rule **448**, agreed rule **448 + 3,024 = 3,472**. At raw ±0.5: 168 vs 2,408. At raw ±1.0: **0** vs 616. The 8-cube at offset 0.62 (a vertex layer): page 0, agreed rule 128.
- *Design catch in the agreed rule:* "counted once" counts **per edge**. Each of the 84 on-plane roots has 36 off-plane neighbours (3,024 ÷ 84 = 36), so the agreed rule stacks **36 dots on every on-plane vertex**. 3,472 "intersection points" would be 532 distinct points (448 + 84). Decide whether the count is of edges touching the plane or of distinct intersection points, and print both.
- *Fault (b):* offsets are in *display* units (after ×1.05), and the slider steps by 0.02 from −2.2. E8 vertex layers sit at x₈′ ∈ {0, ±0.525, ±1.05}. **The slider can only ever reach the layer at 0.** ±0.525 and ±1.05 are unreachable (it jumps 0.52 → 0.54 and 1.04 → 1.06).
- *Evidence (b):* page at 0.50 and −0.50: **1,960** dots, identical to 0.30, with no tie at all. Page at 1.00: 616, with no tie. Forcing `state.slicePos = 0.525` from the console gives 64 lit and 168 dots, which matches my strict count at raw 0.5. So the planned "page = script at 0, ±0.5, ±1.0" check would compare a *tie* case in the script (raw units) against a *non-tie* case on the page. They would disagree for the wrong reason, or agree by accident if both sides use display units.
- *Fix direction:* pick one unit system for the slicer. Raw units are simpler: drop the ×1.05 from the cut test, or snap the slider to the vertex layers. Publish the test table in that unit. Implement the flat-edge = 0 rule in both places. Show "N edges touch at a vertex" separately from "M strict crossings".

### Wobbles it

**W1. The collision count isn't reproducible. Zoom changes it, and the degenerate cases are settled by floating-point noise.**
- *Evidence:* E8, Coxeter view, at rest. Zoom 1 → **2,018,881**, zoom 0.35 → **2,023,614**, zoom 3.2 → **2,016,660**. In exact arithmetic, proper crossings don't change under a uniform scale. Brute force on the same frame finds **153,432** edge pairs where an endpoint lies on the other segment, and **5,400** collinear overlapping pairs. `segProperCross` has no tolerance, so each of these flips in or out depending on rounding at that zoom and canvas size. The count also depends on the canvas pixel size, through `cx, cy, unit`.
- *Worse in other views:* E8 axes view: 93,184 counted, with **744,344 collinear overlaps** and 4.7M vertex-on-segment touches uncounted. 8-cube axes view: the page says **0 crossings** while brute force finds **8,064** collinear overlapping edge pairs (shot `13-cube-axes-detection.png`). The most dishonest picture gets the cleanest score.
- *Note:* Muse's loose thread 1 (tolerance in projected units) is the right fix, but only if the degenerate classes are *counted and labelled* with that tolerance (crossing / passes through a vertex / overlap), as in pressure point 2. A tolerance on proper crossings alone will still drop the overlaps.

**W2. The planned "must flag" case for false neighbours won't flag in the planned units.** Muse's Q3: "Coxeter view at rest… the count is known to be large… a zero would prove the detector broken." Brute-force ε-curve (non-neighbour pairs within ε in the page's 3D projected units, which include the 1.9 factor): ε 0.01 → 0 · 0.05 → 0 · 0.10 → 0 · 0.15 → 2 · 0.20 → 8 · (page default 0.35 → 80). In 2D screen space: 0 coincident pairs. So over the promised 0.01–0.20 range the count is 0–8, not "large", and once B1 is fixed (dropping the 1.9) the curve shifts again. Re-derive the must-flag case after B1, or switch to views with genuine pile-ups. The E8 axes view has **40 roots on the origin** and 2,010 exactly coincident pairs, which is a far better must-flag case.

**W3. Detection stalls the frame loop, and the FPS readout hides the stall.** `runDetection` runs inside `frame()` every 1,500 ms while anything moves. It costs **273–292 ms per run** on this box (3 timed runs, E8 opening view), because the spatial hash degrades towards all-pairs: cells are ≥ 48 px, E8's edges are long, and there are 2M real crossings. While spinning 9 random planes for 22 s: median frame 16.7 ms, but p99 **283 ms**, max 333 ms, 14 frames over 100 ms, about one 280 ms freeze every 1.5 s. The HUD "FPS (measured live)" showed **54–60** the whole time, because `dt` is capped at 0.05 s before averaging, so slow frames are recorded as 50 ms. The comment says "~3×/sec at most", but the code runs about 0.67×/sec. Fix direction: don't cap `dt` in the FPS meter, and move the count to a Worker or split it across frames. (The page honestly makes no performance claim. This is about the meter telling the truth.)

**W4. Ghost crosses show 90 of about 2 million, all in one spot.** `ghosts.length < 90` keeps the first 90 in edge-index order, so every "artifact of the fold" cross sits in one cluster at the left edge of the opening view (shot `01-open-coxeter.png`). That suggests the artefacts live there. Fix direction: sample uniformly (reservoir sampling) and print "showing 90 of 2,018,881".

**W5. "Rotate, slice or change the folding rule and watch them move" isn't true for slicing.** None of the three detectors reads the slicer state. Slice on at 0.30 vs off: identical 2,018,881 / 80 / ledger. Either make them slab-aware or drop "slice" from the sentence.

**W6. Persistence isn't a measurement yet, but the registry lists it as one.** The card is a hard-coded list, and its own text says features are classified "by running it through the rotation planes and the slicer **in your head**". The registry lists it as "detection · invariant vs view-dependent". The 28-plane + seeded-SO(8) test is pending, which is fine. Until it lands, call the card "Persistence — the claims (not yet tested live)".

**W7. Gold dots are misplaced under nested perspective.** The crossing fraction f is computed in 8D (correct), but the dot is placed by linear interpolation between the *projected* endpoints. The perspective fold isn't linear, so that point is not the projection of the 8D crossing point. Example: edge (1,0,0,0,0,0,0,1) → (½,−½,½,½,½,½,½,−½), ×1.05, offset 0.30. Page position (1.009, −0.373, 0.373) vs true projected crossing (1.036, −0.324, 0.324), a gap of 0.074 projected units (about 8 px here). Exact under orthographic. Fix: project the 8D crossing point itself.

### Nitpick

- **N1. No version string anywhere** (title, meta, footer, JSON-LD). Every report has to invent a build ID. Add one, visible in the footer and in the JSON-LD `softwareVersion`.
- **N2. Reset isn't the "exact opening state".** The ghost toggle stays off after Reset (tested), and the zoom-guard hint keeps its "you've zoomed" text. The reset list doesn't name them, so it's consistent with its own list, but not with "exact opening state".
- **N3. The inspector says "Every E8 root has length exactly √2"** for every shape, cube and simplex included (line 1270, unconditional).
- **N4. Under perturbation, the invariants panel still says** "Edges shown: pairs at true 8D edge distance" and degree 56. After jitter they aren't at edge distance. Say "edges of the unperturbed set".
- **N5. Ring labels overlap** (Ring 5/6 and Ring 2/3 at the label angle) in the opening view.
- **N6. Phone width (375 px): the page scrolls sideways** (scrollWidth 406). The page already admits it hasn't checked this. Noted for the record.
- **N7. A code comment says jitter is "deterministic-in-shape"**, but it uses `Math.random()` on every rebuild, so perturbed states can't be reproduced. That matters once "fresh view" trials need seeds.
- **N8. The page's slicer cuts along x₈′; Muse's notes say x₁ = 0.** The counts are identical by symmetry (I checked both: 84 / 448 / 3,024 / 840), but say which axis in both places.

---

## 4. Pending (promised, not yet in this build, so not counted as failures)

- False-neighbour ε-curve 0.01–0.20 with the default marked. The page has one fixed threshold, 0.35.
- Crossing tolerance in projected units (e.g. 0.002); vertex pass-through and overlaps counted and labelled separately; zoom printed beside the count.
- Coincident-point badge ("3 roots share this screen point"), exact vs within-tolerance reported separately.
- Ledger: active-mode label beside every number, a separate distribution per mode, and an "ortho ratio > 1 = bug" self-test (see B1: that self-test would fire today).
- Persistence test: 28 planes × 10°, plus 10 seeded SO(8) rotations at 5°/15°/45°, published seed, match rule (exact for counts, 1e-6 for measured values).
- Tie rule: one endpoint counts once, flat edge counts zero, verified page = script at the vertex-hitting offsets (see B4 for the unit trap and the per-edge stacking question).
- Neutral assent question "What did you see?" with a published scoring rubric. Not on the page.
- Training claim downgraded to "prediction error falls on fresh views". No training or prediction flow exists on the page yet, and the page doesn't make the stronger claim either. ✅

---

## 5. What to test next

1. After the B1 fix: mean r² = 0.375 and max r ≤ 1 for E8, cube and simplex in every ortho view, over 100 random rotations.
2. After the B2 fix: simplex false neighbours = 0 in every view and rotation. Cube axes view = 3,328 at ε = 0.35 (page units), all exact coincidences. E8 axes view = 890.
3. Slicer table, in whatever unit is chosen, page vs script, with these raw-unit E8 expectations. Strict / one-endpoint / flat: 0 → 448 / 3,024 / 840 · ±0.5 → 168 / 2,240 / 672 · ±1.0 → 0 / 616 / 84 · 0.30 → 1,960 / 0 / 0. On-plane roots: 84 / 64 / 14 / 0.
4. Collision count stable across zoom 0.35 / 1 / 3.2 and at two canvas sizes, with overlaps and touches reported separately (E8 axes view: 744,344 overlaps; cube axes view: 8,064).
5. The persistence harness itself: feed it a known invariant (edge count) and a known artefact (ring circles), and check that it classifies both correctly with the published seed.
6. Detection cost after any rework: per-run time under 16 ms, or off-thread. FPS meter uncapped.
7. Fresh-view training trials need seeded randomness (N7) before any prediction-error claim can be repeated.
8. The parts the page says it hasn't driven by hand yet: fullscreen, phone width, cold load.

## 6. Open questions for the next checker (Emi)

- Is "false neighbour" meant to be "not an 8D edge" (Muse's Q1) or "far in 8D" (the page)? Those are different instruments. Should the page report both, by distance class (√2 / 2 / √6 / √8 for E8)?
- For the slicer, should the headline be *edges meeting the plane* or *distinct intersection points*? The agreed "counted once" rule turns 532 points into 3,472 dots at offset 0.
- Should the Coxeter "depth" slider exist inside an "orthographic" mode at all? Any depth ≠ 1 makes the fold non-orthogonal, so the ledger measures the slider, not the fold.
- Is per-view labelling enough, or should every detection number come with its invariant-frame baseline (e.g. the expected 3/8)?
- Does the ×1.05 E8 display scale earn its keep, given it pushes two of three vertex layers off the slider grid?

*Crucible — brutal on the build, fond of the builders. The core is good work. The detectors just need to start doubting themselves the way they ask users to.*
