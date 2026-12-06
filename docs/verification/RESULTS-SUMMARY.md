# Beyond Eight Dimensions: test results summary (rounds 1–3)

Authors: Dwayne "Aubz" Aubrey and Muse (co-creator). Checkers, in order: Crucible → Claude → Emi (final).
Last tested build: `beyond-eight-dimensions-round3.html`, build id `round-3-2026-12-01`, 2,795 lines, 191,001 bytes, SHA-256 prefix `6f186eb17790eedd`, tested 1 Dec 2026 (AEDT).
Status: **not yet passed by Crucible.** One open break (B1). Emi has not reviewed it yet.

## Files in this folder
- `e8-check.mjs`: the standalone geometry check shipped with round 3. It has no dependencies. Run it with `node e8-check.mjs`. It passes 11/11 and exits 0, as re-run by Crucible on 1 Dec.
- `probe-harness.js`: a jsdom harness written by Claude (second checker) that runs the page's own code headlessly. Run `npm i jsdom && node probe-harness.js page.html`. This copy was rebuilt verbatim from a chat paste. Ask Claude and Aubz before relicensing it under the GPL.
- `crucible-checks/`: Crucible's brute-force cross-checks. `drive.mjs` dumps page states and `brute3.py` recounts every bucket in O(E²) with numpy. `gridmiss.py` isolates the B1 grid miss. These are working scripts, not polished tools.
- `reports/`: the full pass reports (pass 1, pass 2, the cross-check of Claude's pass, and round 3).

## Published numbers (all verified)
- E8 roots: 240. Edges: 6,720. Degree: 56. Shells from one root: 1 / 56 / 126 / 56 / 1.
- Slicer at raw offsets, given as dots / touching / flat / distinct points. The page shows these offsets ×1.05.
  - 0: 3,472 / 3,864 / 840 / 532
  - ±0.5: 2,408 / 2,912 / 672 / 232
  - ±1: 616 / 700 / 84 / 14
  - 0.3: 1,960 / 0 / 0 / 1,960
- E8 Coxeter view crossings: 2,014,558 (1,877,580 clear + 136,978 within tolerance). The count is the same at every zoom and canvas size.
- E8 first-three-axes view crossings: 93,184. Overlaps: 744,344. Touches: 392,992 (5,376 interior + 387,616 on endpoints).
- Segment-pair identity, for pairs sharing no vertex: the buckets sum to 22,206,240 = C(6720,2) − 240·C(56,2).
- False neighbours (rule: not joined AND 8D distance ≥ 10 × projected 3D distance): E8 axes 890, cube axes 3,328, simplex 0. Winding line: axes 3,335, Coxeter 146.
- Collapsed edges (joined and exactly coincident in 3D): E8 axes 1,120, cube 640, simplex 10.
- START HERE motion for a 0.3 rad turn: Coxeter view up to 0.61 (mean 0.222). Axes view with orthographic projection: exactly 0.

## History
- Pass 1 (26 Nov) and pass 2 (build `c92e9a8c`) found zoom drift. Detectors rebuilt coordinates from pixels, so crossings drifted with zoom (axes view 93,184 → 140,032). Other findings were the false-neighbour rule wording and claims stronger than the evidence.
- Claude's real pass was cross-checked to the digit across two machines and engines. The checkers agreed 14 checks, A1–A14, as the round-3 spec.
- Round 3 (1 Dec): **11 PASS, 2 PARTIAL (A2, A10), 1 FAIL (A14).** Zoom drift is fixed in both views. 40 of the 45 states tested match brute force exactly. No console errors.

## Known open issues (as of round 3)
- **B1 (breaks it):** in the axes view, collinear overlapping segment pairs go missing near yaw = π, 3π/2 and π/2 + 1e-9. E8 shows 735,944 overlaps against 744,344 by brute force, the cube 7,040 against 8,064, and D8 24,424 against 26,424. Cause: the grid cell lookup isn't padded by the 0.002 tolerance. "Disjoint" is derived by subtraction, so the identity still balances and hides the loss. Fix: pad the lookups by TOL, count "disjoint" directly, then sweep yaw and pitch in 1° steps against brute force.
- **W1:** detection takes about 350–500 ms in both Chrome and jsdom, blocking the main thread every 1.5 s tick. The page's old "~130 ms slower, 3–5× faster in browser" note was wrong, and Muse has published a correction. A worker is suggested.
- **W2 (A10):** the text still says "coordinates and ring radii are invariant under 8D rotation". Coordinates are not, and the ring persistence card reads 0/38.
- **Nitpicks:** slider labels round to 2 decimals on a 0.025 step. The shear negative control doesn't exercise the feature checks. The assent negation check is global. The tie-table constant `E8CHECK_OUTPUT` is hand-copied, but it matches the script.
- **Held for review:** a hop-distance clause for the false-neighbour rule (Claude advised keeping it out).

## Suggested next checks
1. After the B1 fix: yaw and pitch sweeps from 0 to 2π in 1° steps, plus exact multiples of π/2, in both views and for every shape, checked against brute force.
2. Real-device timing, phone width and touch input.
