# Crucible — Stress-test pass 2: *Beyond Eight Dimensions* (v2 probe, update after the 8-pressure-point edit)

**Build under test:** page title unchanged (`Four 8D Point Sets, Folded Down to 3D — Invariance Probe · Beyond Eight Dimensions`). **Still no version string anywhere.** Build ID: SHA-256 prefix **`c92e9a8cc49f62dd`**, 160,845 bytes, 2,364 lines. Previous build (pass 1): `b4971705540cdb9f`.
**Authors:** Dwayne "Aubz" Aubrey and Muse (co-creator). Reviewed by Crucible, 26 Nov 2026 (AEDT).
**Context:** Muse made this update while pass 1 was running, so it was built **without** seeing the pass-1 report. It carries the 8-pressure-point edit, plus most of the 3 loose threads, which landed earlier than the plan said. So "still open" below doesn't mean anything was ignored. Most of it simply hadn't been reported yet.
**Method:** the same tools as pass 1, re-run against the new file. Independent numpy scripts (`indep.py`, `slicer.py`, `brute.py`, plus new ones: `tol.py` for a tolerance-aware brute-force collision count, and `persist.py`, an independent re-implementation of the seeded persistence test with mulberry32 and seed 20261126). Headless Chrome via Playwright, dark scheme, viewport 1400×1000, canvas 848×560. Everything lives in `/workspace/b8d/pass2/` (scripts `p2a/p2b/p2c.mjs`, raw output `verify/p2a.log`, `verify/p2b.log`, dumps `verify/dump-*.json`, screenshots `shots/`). **Console errors and page errors across every run: none.**

---

## 1. Summary

A big, honest edit. Muse built most of what she promised, and much of it checks out against my brute force to the last digit.

- **Fixed:** the Distortion Ledger (pass-1 B1). The magnification is divided out, every orthographic ratio is ≤ 1, and the mean of r² now matches the exact theoretical value (2 + depth²)/8 in every Coxeter view. The ortho > 1 self-test is live.
- **Fixed in the code:** the tie rule (pass-1 B4a). The live slicer, the verification table and my script all give 3,472 / 2,408 / 616 / 1,960.
- **Built and correct:** overlaps and vertex-touches are counted, and both match brute force exactly (5,400 overlaps, 5,520 touches in the opening view; 744,344 overlaps and 392,992 touches in the E8 axes view). Coincident-point badges, the ε-curve and the persistence test are also in. My independent re-run of the persistence test reproduces the page's **31/38** exactly.

Four things break it now:

1. **The page now *claims* the crossing count is zoom-independent "by construction", and it isn't.** Zoom 0.35 → 3.2 moves the count from 2,021,382 to 2,015,063. The 0.002 tolerance only sorts out overlaps. It is never applied to crossings, so about 141k near-touch crossings are still decided by rounding.
2. **Muse's own must-flag test fails on the opening screen.** The default view reports **0 false neighbours** at the default ε = 0.10. The gap bar says the picture "invents … 0 false neighbours". Brute force agrees, so the detector is right and the acceptance test is wrong. But by the rule written in Q3, "a zero would prove the detector is broken". Someone has to retract that sentence or change the default.
3. **"False neighbour" is still "8D distance > 2.0" (pass-1 B2, not yet seen by Muse).** The simplex still reports 10 false neighbours that are true neighbours. The cube still misses 1,280 coincident non-neighbour pairs. That definition now also feeds the ε-curve and the persistence test.
4. **The page contradicts itself about slicer intersections and rings.** The new persistence test correctly measures both as view-dependent (slicer 31/38, rings 0/38). The honesty box, the lede and the meta description still list "the rings, and the slicer intersections" as what is *true*. Pass-1 B3 is half-fixed: the measurement is right, the words aren't.

---

## 2. What changed since `b4971705540cdb9f` (diff)

**New:**
- **Regression-anchor band** under the invariants panel. It's rendered live from the boot E8 build: "240 roots = 112 + 128 · degree 56 · 6,720 edges · 12° = 360°/30", with the max step deviation 8.5e-14°.
- **Tie rule rewritten** to the agreed convention (one endpoint on the plane = 1 dot at that endpoint; both endpoints = 0). One shared function, `sliceDotF`, is used by the live slicer, the persistence test and a new **tie-verification table** (E8, unscaled coordinates, offsets 0, ±0.5, ±1.0, 0.30). The table has a "Page (live)" column, a typed "Node script" column, touching and flat columns, and a verdict line.
- **Shadow-Collision Count:** a tolerance `CROSS_TOL = 0.002` in "projected-coordinate units". Screen coordinates are divided by the zoom-carrying unit. New **overlap** and **vertex-touch** counts, a zoom readout, coincident points (exact vs within-tolerance, union-find) with **×N badges** on the canvas (top 24).
- **False-neighbour ε-curve:** ε 0.01 → 0.20 in 0.01 steps, an SVG chart, the default **ε = 0.10** marked, and a text table.
- **Distortion Ledger:** a mode tag, separate ortho / perspective histograms, magnification divided out (×1.9 Coxeter, ×0.8 perspective), and a red **"BUG — self-test failed"** banner if any ortho ratio exceeds 1.
- **Persistence test, really run:** 28 single-plane 10° turns plus 10 mulberry32 rotations (seed 20261126, 14 plane turns each from {5°, 15°, 45°}). Five features. A published match rule (counts exact, measurements within 1e-6). A re-run button. It runs automatically when a shape loads.
- **Training section:** "prediction error falls on fresh views" stated as an observation, and "the tool teaches invariance" stated as a hypothesis pending a control group. **Predict-before-you-look** prompt for gold dots, with per-trial error. A **survival prediction** for the ring pattern. **Assent test** "What did you see?" with a published 4-rule rubric and keyword auto-scoring.
- Registry entries for Prediction prompt and Assent test. The persistence kind now names the seed.

**Changed:**
- The detection change-signature is finer for camera moves (yaw and pitch to 3 dp).
- The spatial-hash cell size is in projected units.
- The "How this page is checked" note now cites the tie table.
- The static Persistence badge list (and its "in your head" wording) is **removed**.

**Not changed (and still relevant):** the false-neighbour 8D test (`d8 > 4.0`), the gold-dot placement under perspective, the ghost sampling (first 90), the FPS meter, the honesty-box wording, the meta descriptions, Reset's scope, the inspector text, the jitter comment.

---

## 3. Since pass 1: fixed / still open

| Pass-1 item | Status in `c92e9a8cc49f62dd` | Evidence |
|---|---|---|
| **B1** Ledger > 1 in ortho | ✅ **Fixed** | Opening view: "median edge keeps 53% · mean 51% · 0 stretched beyond 1.10×", self-test "all ratios in [0, 1] — pass". Brute mean r²: depth 0 → 0.2500, 0.55 → 0.2878, 1 → 0.3750, exactly (2+d²)/8. Axes view 0.3750. Max ortho ratio 0.836 (Coxeter), 1.000 (axes). Still passes with jitter 0.6 |
| **B2** False neighbour = "d8 > 2.0", not "not an edge" | ❌ **Still present** (Muse hadn't seen it) | Simplex axes view: **10** at every ε 0.01–0.20; all 10 are 8D neighbours. Cube axes view: 2,048 flat across the curve; brute non-neighbour coincident pairs = 3,328 |
| **B3** Slicer labelled Invariant | ⚠️ **Half fixed** | The persistence test now says "View-dependent · present 31/38" (independently reproduced). The honesty box still says "What is true here is the coordinates, the counts, the rings, and the slicer intersections"; the lede and meta description say the same |
| **B4a** Page tie rule ≠ agreed rule | ✅ **Fixed** | Live slicer at offset 0: "84 of 240 points lit · **3,472** gold edge-crossing dots". The table matches my script: 0 → 3,472 / 3,864 touching / 840 flat; ±0.5 → 2,408 / 2,912 / 672; ±1.0 → 616 / 700 / 84; 0.30 → 1,960 |
| **B4b** Test offsets ±0.5 / ±1.0 can't hit a vertex on the live slider | ❌ **Still present, and now hidden** | The table verifies *unscaled* coordinates. The live slider is still ×1.05: at 0.50 → 1,960 dots (no tie, same as 0.30); at 1.00 → 616 (no tie). Forcing `slicePos = 0.525` gives 2,408, which matches the table. So the table certifies a code path a user can only reach at offset 0 |
| **B4 design** Per-edge counting stacks dots | ❌ **Still open** (now visible) | The canvas reads "84 points lit · **3472 edge crossings**" (shot `07-slicer-offset0.png`). That's 36 dots on each on-plane root, 532 distinct points. The readout says the dots are "where edges pierce the cut plane", but 3,024 of them touch rather than pierce |
| **W1** Crossing count changes with zoom | ❌ **Still present**, now contradicted by an explicit claim → **promoted to Break** (B1 below) | See B1 |
| **W2** Must-flag case won't flag | ❌ **Now on the opening screen** → **promoted to Break** (B2 below) | See B2 |
| **W3** Detection stall, FPS hides it | ❌ **Worse** | `runDetection` E8 opening view 383–445 ms (pass 1: 273–292); E8 axes view 326–491 ms. Spinning 9 planes at 2× for 22 s: median frame 16.7 ms, p99 **300 ms**, max 333 ms, 15 frames over 100 ms. HUD FPS showed 56–60 throughout (still `dt` capped at 0.05) |
| **W4** Ghosts = first 90 of ~2M, clustered | ❌ Still present | Code unchanged (`ghosts.length < 90`); the cluster is visible at left in `01-open.png` |
| **W5** "Slice" doesn't move the detectors | ◐ Mostly fixed | The live note now says "Move the camera or change the projection". The pre-count placeholder still says "rotate, slice and refold" |
| **W6** Persistence wasn't a measurement | ✅ **Fixed** (new caveats in W3–W4 below) | 38 tests really run; 31/38 reproduced independently |
| **W7** Gold dots misplaced under perspective | ❌ Still present | Placement code unchanged (linear interpolation in screen space) |
| **N1** No version string | ❌ Still present | grep: none in title, meta, footer or JSON-LD |
| **N2** Reset ≠ exact opening state | ❌ Still present (now more) | After Reset: ghost toggle stays off, the zoom-hint text stays "you've zoomed", the prediction trials (2) and the survival verdict stay |
| **N3** Inspector says "Every E8 root has length √2" for all shapes | ❌ Still present | Line 1450, unconditional |
| **N4** "Pairs at true 8D edge distance" under perturbation | ❌ Still present | Invariants panel text unchanged |
| **N5** Ring labels overlap | ❌ Still present | `01-open.png` |
| **N6** Phone width overflows | ❌ **Worse** | 375 px viewport: scrollWidth **432** (pass 1: 406). The page still honestly lists phone width as unchecked |
| **N7** "deterministic-in-shape" jitter uses `Math.random` | ❌ Still present | Line 955 |
| **N8** x₈ vs x₁ | ✅ Moot | The page consistently uses x₈′; counts are identical by symmetry |

---

## 4. Full anchor regression (my scripts, re-run unchanged)

| Anchor | Independent script | Page (`c92e9a8cc49f62dd`) | |
|---|---|---|---|
| 240 = 112 + 128 | 240 / 112 / 128 | anchor band "240 roots = 112 + 128", HUD 240 | ✅ |
| Degree 56 | min = max = 56 | "degree 56" | ✅ |
| Edges | 6,720 | 6,720 | ✅ |
| Coxeter order and orbits | 30; 8 × 30 | 8 rings × 30, total 240 | ✅ |
| 12° step | 11.9999999999999 – 12.0000000000002 | "max deviation 8.5e-14°" | ✅ |
| Ring radii | 0.238235 … 1.139572 (Bourbaki basis) | 0.238 … 1.140, all 8 match | ✅ |
| On-plane roots at 0 | 84 | "84 of 240 points lit" | ✅ |
| Slicer at 0 (strict / one-end / flat) | 448 / 3,024 / 840 | table dots 3,472 = 448 + 3,024, touching 3,864, flat 840 | ✅ |
| Slicer at raw ±0.5, ±1.0, 0.30 | 2,408 · 616 · 1,960 | table matches; live 0.30 = 1,960 | ✅ |
| Cube / simplex / winding line | 256 / 1,024 / 8 · 9 / 36 / 8 · 1,600 / 1,599 / 1–2 | same | ✅ |
| Rotation drift | n/a | ‖RᵀR − I‖_F = 8.3e-16 after 22 s of spinning (R is rebuilt from angles every frame) | ✅ |

---

## 5. Findings (this build)

### Breaks it

**B1. "Zoom-independent by construction" is printed on the page, and the count moves with zoom.**
- *Fault:* the tolerance `TOL` is applied only to the *collinear* test (overlaps) and the vertex-touch pass. The crossing test is still a strict sign test (`d1 > 0 && d2 < 0 …`) with **no tolerance**, despite the card's definition ("intersect … within a tolerance of 0.002"). Dividing by the zoom-carrying `unitD` doesn't cancel rounding.
- *Evidence:* E8 opening view, nothing else changed. Zoom 0.35 → **2,021,382** · 0.8 → 2,019,150 · 1.0 → **2,018,253** · 1.25 → 2,016,472 · 2.0 → 2,017,145 · 3.2 → **2,015,063**. Smaller canvas (866×496): 2,017,002. Touches (5,520) and overlaps (5,400) stay put at every zoom, so the tolerance logic works where it's used. Brute force on the zoom-1 frame, in projected units: **1,877,580** crossings are clear of the tolerance, and **141,396** of the page's counted crossings have an endpoint within 0.002 of the other segment's line. Those are the ones that flip.
- *Expected:* the page's own words: "counts above … would be identical at any other zoom".
- *Fix direction:* apply the tolerance to crossings too. A pair counts as a crossing only if all four orientation values clear `TOL × length`; otherwise classify it as a touch, an overlap or "ambiguous within tolerance", and print that bucket. Test: the same six zooms and two canvas sizes must give identical crossing, touch and overlap counts.

**B2. The team's must-flag test fails on the opening screen, and the detector is right.**
- *Fault:* Muse's Q3 named the Coxeter view at rest as the case that must flag many false neighbours ("a zero would prove the detector is broken"). With ε = 0.01–0.20 in projected units, it doesn't.
- *Evidence:* the page's ε-table for the opening view: 0.01–0.12 → **0**, 0.13–0.16 → 2, 0.17–0.19 → 4, 0.20 → 8; at the default ε = 0.10 → **0**. The gap bar reads "the picture invents 2,018,253 crossings and **0 false neighbours**". Brute force agrees (pass 1: non-neighbour pairs within ε: 0 at 0.10, 8 at 0.20). There are no coincident points in this view (screen or 3D).
- *Why it matters:* the probe's flagship view now tells users the picture invents no false nearness. The team's own falsification test says that proves it's broken. One of those has to give. My evidence says the test is wrong, not the code.
- *Fix direction:* retract the Q3 sentence and name a real must-flag case. The E8 axes view gives 890 false neighbours at every ε and a ×60 badge, because 60 roots have x₁ = x₂ = 0. Or reconsider what ε should be measured in (see W1).

**B3. False neighbour is still "8D distance > 2.0", and the new modules inherit it.** (Pass-1 B2, which Muse hadn't seen.)
- *Evidence:* 8-simplex, axes view: the ε-curve is **10 at every ε**, all exact coincidences, all true 8D neighbours (shot `06-simplex-axes-detection.png`). The coincidence text adds "A coincidence is the extreme false neighbour: distinct in 8D" over a 6-point badge made of mutual neighbours. 8-cube, axes view: the curve is flat at 2,048; brute-force non-neighbour coincident pairs = **3,328** (1,280 Hamming-2 pairs missed). The persistence "false-neighbour count" feature uses the same rule.
- *Fix direction (unchanged):* test `!isEdge(i,j)`. Regression: simplex = 0 everywhere; cube axes = 3,328.

**B4. The page says both "slicer intersections and rings are what is true" and "slicer intersections and rings are view-dependent".**
- *Evidence:* the honesty box (unchanged) says "What is true here is the coordinates, the counts, **the rings, and the slicer intersections**." The lede says "Read the invariants first — counts, degrees, coordinates, radii, slicer intersections". The meta and og descriptions say the same. The persistence card on the same page says "Coxeter rings … **View-dependent · present 0/38**" and "Slicer gold-dot count … **View-dependent · present 31/38**". The live slicer at 0.30: 0° → 1,960, 20° → 2,080, 45° → 1,568.
- *Fix direction:* reword everywhere. Slicer counts are *computed in 8D and independent of the fold*, but depend on rotation and offset. The rings' *orbit structure* is a property of the Coxeter element, while the *drawn rings* belong to one plane.

### Wobbles it

**W1. "Projected-coordinate units" are a different physical size in each view.** The ledger divides out the display magnification. The ε-curve, the crossing tolerance and the coincidence tolerance **don't**: they use `px/py/pz`, which include ×1.9 (Coxeter), ×1 (axes) and ×0.8 (perspective), and in the Coxeter view z is also multiplied by depth. So ε = 0.10 means 0.053 true units in the Coxeter view and 0.10 in the axes view. That makes cross-view comparisons, and the persistence feature "false-neighbour count in this projection", quietly unfair. Fix: one unit, magnification divided out, stated once.

**W2. The tie table certifies the unscaled path, while the live slider is scaled ×1.05.** (Pass-1 B4b.) Its verdict says "the page's live counts equal the Node script's counts". They are the page's counts from a *separate* unscaled call, compared against an `expected` object typed into the page (`{ "tie-0": 3472, … }`). The "Node script" column is typed constants too, and **no Node script ships with the page** (Muse's Q2 said it would be published with the tool). The live slider can't reach the ±0.525 / ±1.05 vertex layers (0.50 and 0.52 give 1,960; 0.54 gives 616), so the user never sees the tie behaviour off zero. Fix: snap the slider to the vertex layers or drop the ×1.05 from the cut, and ship the script.

**W3. Persistence: the 28-plane half is blind to the slicer.** Independent re-run: all **28/28** single-plane 10° tests keep the 0.30 count at 1,960. 21 planes don't touch x₈, and the 7 that do happen to give 1,960 at 10°. The verdict "view-dependent" rests entirely on the random half: 7 of 10 seeded rotations differ (1,898, 1,998, 1,998, 1,932, 1,750, 1,568, 1,948). That's honest, but it shows that a 10° single-plane sweep is weak evidence of survival. The "Survives 38/38" badges go only to point lengths and edge lengths, which any rotation preserves by construction, so no feature that could have failed is shown surviving. Add a feature that should survive and *could* fail, e.g. degree sequence or count, recomputed from rotated coordinates with the edge rule.

**W4. Persistence goes stale silently.** It re-runs on shape load and on the button, not on a view or method change. After switching to the axes view, the card still read "False-neighbour count at ε = 0.10 **in this projection** stays at its unrotated count (**0**)" while the live count was 890. After pressing Re-run: "(890) · present 13/38". Either re-run on projection change, or stamp the result with the projection it ran in.

**W5. The assent auto-scorer misreads the two cases it exists to tell apart.** Rule 1 ("shadow" words) is applied first and ignores negation; the claim regex matches inside "did not see E8". Tested:
- "I saw E8 itself, not a shadow — the real eight-dimensional shape." → **"Describes a shadow or projection"**
- "I saw the true E8, no projection involved" → **"Describes a shadow or projection"**
- "I did not see E8, only numbers." → **"Claims to have seen E8"**
- "Lots of edges and lines spinning" → "Describes numbers only"
- Correct: "I saw E8." → claim; "A projection of E8." → shadow; "I saw it" → unscored.

The page does say "a rough first pass … the rubric — not the score — is the standard". Fair, but the score is what users will read. Fix: drop the auto-score or show it as "keywords found: …" and leave the scoring to a person.

**W6. "Predict before you look" doesn't stop you looking.** The gold-dot count is on screen (slice panel, invariants panel, canvas banner) while you type. Trial 1: predicted 1,960 with 1,960 visible → "error 0". The offset isn't tied to the prediction, and nothing enforces a fresh view. The survival prediction shows its verdict the instant you click, from the load-time run, before "run the test". So prediction error as measured can be gamed by accident. Fix: hide the counts while a prediction is pending, lock the offset at record time, and draw the offset from a seed.

**W7. Detection got slower; the frame stall and the FPS meter are unchanged.** See the table: 383–491 ms per E8 run, p99 frame 300 ms, HUD 56–60. The new O(n²) union-find and the vertex-touch pass add to it. Small sets are fine (cube and winding line 8–73 ms).

**W8. Gold dots under perspective, and ghost sampling.** Both unchanged from pass 1 (W7, W4).

### Nitpick

- **N1.** No version string. Every report still has to invent a build ID from the hash.
- **N2.** Reset leaves the ghost toggle, the zoom hint, the prediction trials and the survival verdict. Either list them as kept on purpose ("session data") or reset them.
- **N3.** Inspector "Every E8 root has length exactly √2" shown for every shape.
- **N4.** "Pairs at true 8D edge distance" still shown under perturbation.
- **N5.** Ring labels 2/3 and 5/6 overlap.
- **N6.** Phone width: scrollWidth 432 at 375 px (was 406).
- **N7.** The jitter comment says deterministic; the code uses `Math.random`. That matters now that fresh-view trials want seeds.
- **N8.** The prediction input silently truncates 12.7 to 12 (`parseInt`).
- **N9.** The perspective histogram note says "Last measured … E8" after you switch to another shape. It's labelled, but it sits under the live shape's ledger. The stale ortho note also doesn't record which depth or view it came from.
- **N10.** Coincidence is measured on the 2D screen, while false neighbours are measured in 3D. They are different spaces, so a pair can be badged as coincident without being a 3D false neighbour. State both spaces.
- **N11.** The DOM comment still says detection runs "~3×/sec at most"; the throttle is 1,500 ms.

---

## 6. Pressure points and loose threads vs promises

| Promise | Status | Notes |
|---|---|---|
| 1. ε-curve 0.01–0.20, default marked | ✅ Built | Chart and table, default 0.10 marked. Inherits B3 (definition) and W1 (units) |
| 2. Crossings in 2D screen, tolerance, vertex pass-through and overlaps labelled, recount on camera move | ◐ Partly | Touches and overlaps are correct (brute-exact). Crossings ignore the tolerance (B1). Recount on camera move works (orbit → 2,004,588 / 734 / 230) |
| Loose thread 1: tolerance in projected units, zoom printed | ◐ Built, claim false | Zoom printed; "identical at any other zoom" is false (B1) |
| 3. Ortho ratio > 1 self-flag, mode labels, per-mode distributions | ✅ Built and correct | Banner never fires because the bug is fixed; mean r² identity holds exactly |
| 4. Persistence 28 × 10° + 10 seeded at 5/15/45 | ✅ Built, reproduced | 31/38 slicer reproduced independently. Caveats W3, W4 |
| Loose thread 3: match rule | ✅ Built | Counts exact, measurements 1e-6, as published |
| 5. Coincident-point badge, exact vs within-tolerance | ✅ Built | E8 axes view: 9 exact screen points, largest ×60 (= roots with x₁ = x₂ = 0, verified); winding line: 457 within-tolerance groups. Caveat N10 |
| 6. Training claim downgraded | ✅ Built | Wording is exactly as promised. Measurement weak (W6) |
| 7. Neutral assent question plus published rubric | ✅ Question and rubric · ⚠️ auto-scorer (W5) | |
| 8. Tie rule, verified at vertex-hitting offsets | ✅ Rule · ⚠️ verification path (W2) | |
| Loose thread 2: flat edges = 0 dots | ✅ Built | 840 / 672 / 84 flat edges, 0 dots, matches my script |

---

## 7. What to test next

1. After the B1 fix: crossing, touch and overlap counts identical at zoom 0.35 / 0.8 / 1 / 1.25 / 2 / 3.2 and at two canvas sizes. Expected crossings clear of tolerance in the opening view ≈ 1,877,580 (my brute, zoom 1).
2. After the B3 fix: simplex false neighbours = 0 in every view, rotation and ε; cube axes = 3,328 at every ε (they're exact coincidences).
3. Re-pick the must-flag case (B2) and test it at every ε on the curve.
4. Slicer reachable at the vertex layers in the units the slider uses; 0 / ±0.5 / ±1.0 live counts equal to the table.
5. Persistence: add a fallible-but-invariant feature; re-run on projection change; check 13/38 (axes-view false neighbours) against an independent run once the definition is fixed.
6. Assent scorer against a labelled set of 20 answers, including negations.
7. Detection under 16 ms per run or off-thread; uncapped FPS meter.
8. The script referred to as the "Node script" should be shipped and run. Then the "Node script" column is evidence, not typing.

## 8. Open questions for the next checker (Emi)

- Should "false neighbour" be measured in 3D projected space (current), on the 2D screen (where crossings and coincidences live), or both? The answer changes whether the Coxeter view at rest has *any* false neighbours.
- With the agreed tie rule, the headline at offset 0 is 3,472 "crossing dots" over 532 distinct points. Is that the number a user should learn to predict?
- Is a persistence test whose only "survivors" are tautologies (lengths under a rotation) evidence of anything? What should a non-trivial survivor be?
- Is keyword auto-scoring of a free-text assent answer defensible at all, or should the page only collect answers?

*Crucible — the builders moved a long way in one edit, mostly in the right direction. The remaining leaks are where the page's words got ahead of its code.*
