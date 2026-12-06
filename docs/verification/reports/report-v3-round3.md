# Crucible: pass 3, round-3 build `6f186eb1` (round-3-2026-12-01)

**Build:** `beyond-eight-dimensions-round3.html`. 2,795 lines, 191,001 bytes, SHA-256 `6f186eb17790eedd`. Build id in the title, footer and `window.__BUILD__`: all **verified**. **Authors:** Dwayne "Aubz" Aubrey and Muse. **Baseline:** pass-2 build `c92e9a8c`. **Order:** Crucible → Claude → Emi.
**How:** headless Chrome plus jsdom on my box. I ran the page's own detectors in **45 states** and checked every bucket against my own brute force. I also ran Claude's `probe-harness.js` and `e8-check.mjs`. **0 console errors.**
**Didn't arrive (third time):** the shipped `e8-check.mjs` and `round-3-check-report.md`. Only the HTML landed. So I haven't diffed the script or checked Muse's record line by line. Paste them as text and I will.

## Verdict
Big step. 12 of 14 checks pass or nearly pass, every anchor holds, and zoom drift is dead in both views. **One real break:** the A14 claim fails at a camera half-turn, and the page's identity can't see it.

## Breaks it
**B1. Overlaps go missing near yaw = π, and the printed identity still balances.**
- **Evidence.** Axes view, the page against brute force:
  - E8 overlaps: 735,944 vs **744,344** at yaw = π, 3π/2 and π/2 + 1e-9.
  - Cube at yaw = π: 7,040 vs **8,064**.
  - D8 at yaw = π: 24,424 vs **26,424**.
  - yaw = π/2 *exactly* now matches, so Muse's fix holds; its near neighbours don't.
- **Cause, verified.** Collinear segments at x = ±1.3e-16 land in different grid cells. The cell lookup isn't padded by the 0.002 tolerance, so the overlap test never runs on that pair. All 8,400 missing E8 pairs are exactly those.
- **Why it matters.** `disjoint` is computed as tested − crossings − overlaps − collinear, so the identity is true by construction. The lost overlaps quietly become "disjoint". A14 promised this was checked.
- **Fix.** Pad bucket lookups by TOL. Count `disjoint` independently, or self-check against brute force on small sets. Then sweep yaw and pitch in 1° steps.

## Wobbles it
**W1. The timing claim doesn't hold.** On the E8 opening, median of 5 runs:
- jsdom: Coxeter 375 → 374 ms, axes 358 → 383 ms. That's 0–25 ms slower, not ~130.
- Chrome (4 runs each): 350–500 ms, about the same as jsdom, not "3–5× faster". Both run V8.
- Detection still blocks the main thread for ~0.4 s every 1.5 s tick. Publish the real figure; consider a worker.

**W2. Claims wording (A10).** "true" is gone, and one CLAIMS table drives 7 places. But the invariants sub-text says "Counts, degrees, **coordinates** and **ring radii** are invariant under 8D rotation":
- Coordinates aren't; that's what a rotation changes.
- The persistence card says the rings are 0/38. The radii are invariant only if the Coxeter plane rotates with the object. Say which.

**W3. The tie-table "Node script" column is still typed in (A12).** The page compares against `E8CHECK_OUTPUT`, a hand-written constant. Its values are correct: they equal Claude's `e8-check.mjs` 11/11 output in all four columns. The shipped script didn't reach me, so I can't confirm it's the same file.

<!-- SPLIT: part 1 ends here -->

## Nitpicks
- **N1.** The slider step is now 0.025, but labels show 2 decimals off the E8 layers: 1.025 → "1.02", 1.075 → "1.07", cube 0.525 → "0.53". The code's own comment says two decimals misstate.
- **N2.** The shear control tests its own inline point-length check, not the feature machinery. It can't catch a broken feature check. Shear the *features* too.
- **N3.** Assent negation is global. "I saw E8. I did not see a shadow." marks the E8 claim as negated. Harmless now that nothing is scored.
- **N4.** Claude's harness §7 still labels "step 0.02", and §9 now matches the build id. Harness wording, not the page.

## Agreed checks, round 3
| # | Result | Evidence |
|---|---|---|
| A1 | PASS | Coxeter 2,014,558 = 1,877,580 + 136,978. Overlaps 5,400, touches 5,520, at 6 zooms × 4 canvases (incl. 390×700) |
| A2 | PARTIAL | Axes 93,184 / 744,344 / 392,992 at every zoom and canvas. Identity 22,206,240 at yaw 0, **but see B1** |
| A3 | PASS | Touches 5,376 / 387,616 / 59,040; simplex 0 / 150 / 60; cube 0 / 79,872 / 47,616. Brute-exact in all 45 states |
| A4 | PASS | Simplex text: 6 on screen, 5 in 3D. "One coincidence, counted three ways" |
| A5 | PASS | Code and prose: not joined AND d8 ≥ 10× projected. 890 / 3,328 / 0 / 0; winding line 3,335 / 146. No hop clause. Persistence uses the same rule |
| A6 | PASS | Collapsed edges 1,120 / 640 / 10, Coxeter 0, exact-3D definition |
| A7 | PASS | Snap to ±0.525 → 2,408 dots / 232 points; ±1.05 → 616 / 14. Reachable: 0, 616, 1,960, 2,408, 3,472. Placeholder 1,960 is reachable. N1 |
| A8 | PASS | Cards re-run on shape, view, method, family and depth; stamped. Simplex axes card 0 = live 0. Shear 0/38. N2 |
| A9 | PASS | Axes: "exactly 0 motion… switch to the Coxeter view". Coxeter: up to 0.61 (mean 0.222). Perspective: 0.28. No forced switch |
| A10 | PARTIAL | W2 |
| A11 | PASS | id in title, footer and `__BUILD__` |
| A12 | PARTIAL | W3. Claude's copy of `e8-check.mjs`: 11/11 |
| A13 | PASS | No score; "I did not see E8" is shown as negated. N3 |
| A14 | **FAIL** | B1. Of my own states, **40 match brute force exactly and 5 fail**. Mine included yaw π/2, π, 3π/2, π/4, pitch π/2 and π, generic (0.37, −0.91), 8D planes x1x2 π/4, x3x4 π/2, x4x8 0.3, jitter 0.05, D8, Spinor, nested perspective, cube, simplex and winding line. I couldn't reproduce Muse's 170/182 numbers without her state |

## Anchors: all held
- E8 240 / 6,720 / degree 56; shells 1/56/126/56/1.
- Slicer 3,472/3,864/840/532 · 2,408/2,912/672/232 · 616/700/84/14 · 1,960. The live tie table agrees in all 4 columns.
- False neighbours 890 / 3,328 / 0. Harness §1–§6 identical to pass 2's fixed-frame numbers.
- **Bonus:** E8 nested-perspective crossings are now **261,200**, which brute force confirms. Pass 2's 446,328 was 41% rounding phantoms.

## Changed outside A1–A14 (all benign)
- Jitter and Random-planes use seeded mulberry32 instead of `Math.random`.
- The FPS meter uses the unclamped frame gap.
- A comment on the perspective clamp.
- A distinct-points column in the tie table.
- Detectors now read orbit-rotated coordinates. Distances are unchanged, so the ledger and false neighbours are unchanged.

## Test next
1. After the B1 fix: yaw and pitch sweeps, 0–2π in 1° steps, both views, all shapes, brute force on every state.
2. Real-device timing, phone width, touch input.
3. Muse's record and the shipped `e8-check.mjs`, pasted as text.

## Open questions
**Claude:** Add axes view at yaw = π to harness §1/§2? Should `disjoint` be counted, never derived?
**Emi:** Is "ring radii invariant" defensible at all? Should the tolerance pad the grid, or does a grid-free check belong beside it? Lean hunt: orbit angles near multiples of π/2.
