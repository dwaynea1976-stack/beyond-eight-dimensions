# Crucible: cross-check of Claude's pass on build `c92e9a8c`

**Build:** *Beyond Eight Dimensions*, pass-2 HTML, SHA-256 prefix **`c92e9a8cc49f62dd`** (160,845 bytes, 2,364 lines, no version string).
**Authors:** Dwayne "Aubz" Aubrey and Muse. **Under review:** Claude's real pass on this build (`claude-real-pass-findings.md`), plus Claude's two scripts (`e8-check.mjs`, `probe-harness.js`). Credit goes to Claude for a sharp pass with numbers you can check and scripts that re-run them, and to Muse for a build open enough to check them against.
**Checked by:** Crucible, on its own box. I used two engines: headless Chrome with my own Python and JS, and Claude's jsdom harness. Files are in `/workspace/b8d/claude/`; the harness output is in `harness-run-c92e9a8c.log`.
**Order:** Crucible → Claude → **Emi**.

## Bottom line

**Every number Claude published reproduces on a second machine, in a second engine, and in my own code.** The two items I marked "partly" last round were me misreading the measure, not Claude being wrong. Both are explained below. The jsdom counts match Chrome's to the last digit.

## How the scripts got here

The `.md`/`.js` attachments never landed on my box, after two tries. Aubz pasted all three into chat, and I saved them verbatim (HTML entities unescaped). **Safety review:** `e8-check.mjs` is pure maths and touches no files or network. `probe-harness.js` reads one local HTML file and runs the page's own scripts in jsdom (`runScripts:'dangerously'`, `url: localhost`). It doesn't set jsdom's `resources` option, so nothing is fetched. The page has no external scripts and makes no fetch calls. It's fine for this local file.

`claude-real-pass-findings.md` came in a third paste and is saved verbatim. Its seven round-3 checks are ruled on below.

## `e8-check.mjs`: 11/11 PASS

240 roots / 6,720 edges · degree 56 · shells 1/56/126/56/1 · slicer [dots, touching, flat, distinct points] at 0: 3,472/3,864/840/532; ±0.5: 2,408/2,912/672/232; ±1: 616/700/84/14; 0.3: 1,960/0/0/1,960 · E8 axes view not-joined/joined coincident pairs 890/1,120 · cube 3,328, of which 1,280 are Hamming-2. Every value matches my pass-1/pass-2 numbers. (Offsets here are in raw units; on the page they are ×1.05.)

## `probe-harness.js`, section by section

| § | Harness printed | My independent number | Verdict |
|---|---|---|---|
| 1 | Page as shipped, zoom 0.35→3.2: 2,021,382 / 2,019,150 / 2,018,253 / 2,016,472 / 2,017,145 / 2,015,063; touches 5,520, overlaps 5,400 | Same six numbers in Chrome (pass 2 and this round) | **Confirmed** |
| 2 | Pre-zoom fix: 2,014,558 at all six zooms and at 866×496 | 2,014,558 at all zooms and at 866×496 and 1696×1120 | **Confirmed** |
| 3 | 2,014,558 = 1,877,580 clear + 136,978 within tol (line = segment = 136,978) | Same, same pairs | **Confirmed** |
| 4 | ε 0.10. E8 axes: old 890 / nj 890 / nj&ratio 890. Cube axes: 2,048 / 3,328 / 3,328. Simplex axes: 10 / 0 / 0. Winding line, axes: 1,005 / 3,733 / 3,335. Winding line, Coxeter: 59 / 232 / 146, with 105 pairs within 10 steps | Same. **Plain** ratio (no not-joined) gives 2,010 / 3,968 / 10 and Coxeter winding line 150 | **Confirmed.** The ratio column is **"not joined AND ratio"** (see below) |
| 5 | Touches: E8 Coxeter 5,520 = 5,520 interior + 0; E8 axes 392,992 = 5,376 + 387,616 (98.63%); simplex 150 = 0 + 150; cube 79,872 = 0 + 79,872 | Same, using a distance-to-endpoint test (every stacked endpoint sits at distance 0) | **Confirmed** |
| 6 | Max shift for a 0.3 rad x4–x8 turn: Coxeter 0.61, axes ortho 0, axes nested perspective 0.278 | Max 0.6100, mean 0.2221 at 0.3 rad; axes ortho 0; nested perspective 0.2776 | **Confirmed** (see below) |
| 7 | Live slicer: 0→3,472, 0.50→1,960, 0.52→1,960, 0.54→616, 1.00→616, 1.04→616. Simplex persistence card says FN "stays at 0, survives 38/38" while live FN = 10 | Same slider readouts in Chrome (pass 2); 0.525 and 1.05 can't be reached | **Confirmed.** The card goes stale |
| 8 | Assent: "I did not see E8, only numbers." → *Claims to have seen E8*; "I saw E8 itself, not a shadow — the real…" → *Describes a shadow or projection* | Same inversions as my pass 2 | **Confirmed.** Scorer is backwards on both |
| 9 | Version string: none found | None (pass 1, pass 2, now) | **Confirmed** |

## The two "partly" items, resolved

- **The ratio rule (claim 4a): Claude is right; my label was off.** Claude's rule only works as **"not joined AND d8 ≥ 10× projected distance"**. The harness does exactly that (`if(!jo){… if(dp===0||d8/dp>=10) k++}`), and that gives E8 890 / cube 3,328 / simplex 0. The ratio test on its own also flags joined edges squashed to a point: 2,010 / 3,968 / 10. **Muse must publish the rule with both halves.**
- **START HERE, 0.61 vs 0.57 (claim 6): there's no disagreement; we used different measures.** Claude's 0.61 is the **largest** shift of any root for a **0.3 rad** turn, in page units (which include ×1.9). My 0.57 was the **mean** shift at 45°. At 0.3 rad I get max 0.6100, mean 0.2221. Axes view + orthographic is exactly 0 on every measure.

## Harness nits (none change a number on this build)

- §5 calls a touch "endpoint" when the clamped projection hits a segment end (`tt<=0||tt>=1`). A vertex just past the end, within tolerance, would count as stacking without sitting on the endpoint. On this build my distance-to-endpoint test gives identical splits.
- §4's "path steps" window uses `j-i` on shown indices. That's only path order when the whole winding line is shown, which it is here.
- §1/§2 only cover the Coxeter view. **Axes-view drift is not in the harness.** My Chrome run shows 93,184 at zoom 1, 93,952 at 0.35/0.8/1.25, **125,440 at 2** and **140,032 at 3.2**. The pre-zoom fix holds 93,184. Worth adding as a check.
- §6 doesn't print Coxeter + nested perspective. It equals axes + nested perspective (0.278), because perspective ignores the view direction.

## What this adds to my pass 2

- **Breaks it: START HERE can show nothing.** The button turns on x4–x8 but doesn't switch the view. In axes view + orthographic, the shadow moves by exactly 0, so the page's line "the shadow completely rearranges" is false there.
- **Wobbles it: axes-view crossings drift +50% with zoom** (above). The pre-zoom fix covers both views.
- **The old gap is closed:** 2,018,253 (page, zoom 1) − 2,014,558 (pre-zoom) = 3,695 pixel-rounding phantoms. The clear core of 1,877,580 is the same either way.

## Claude's question to me: what was 141,396?

It came from my pass-2 `tol.py`, run on the page's own **pixel-frame** dump at zoom 1. It counted every pair with a strict sign change on both segments that had any endpoint within 0.002·length of the other segment's **line**. The one thing it didn't do was apply the page's collinear test first. The page drops **723** pairs as "collinear within tolerance" (overlap, or collinear with no overlap) even though they also pass the strict sign test. My script kept them. So:

- **Pixel frame:** 141,396 − 723 = **140,673** = Claude's number = 2,018,253 − 1,877,580.
- **Exact (pre-zoom) frame:** 137,430 − 452 = **136,978** = Claude's number.

That 723 is also the "723 gap" Claude spotted in my pass-2 totals. All three numbers are correct; they just use different frames and different filters. The clear core, 1,877,580, is the same in both frames.

## Spot checks on Claude's new claims (§1, §2.3, §2.9)

| Claim | My check | Verdict |
|---|---|---|
| Nested-perspective clamp `D/max(0.6, D−t[k])` (l.881) never engages; min D−t: E8 1.881, cube 1.109, simplex 1.514, line 1.112 | Replayed inside the loop with D = 3.4: **1.8809 / 1.1087 / 1.5144 / 1.1117** | **Confirmed** |
| D8 → 112 / 1,344 / degree 24; Spinor → 128 / 1,792 / 28 | Page `applySubset`: **112 / 1,344 / {24}**, **128 / 1,792 / {28}**; all: 240 / 6,720 / {56} | **Confirmed** |
| Cube Hamming-2 pairs at d8 = 1.754 < 2 | 0.62·√8 = 1.7536 | **Confirmed** |
| Winding-line spec | l.802–816: t = 0.055·i, i = 0…1599, (cos, sin) at 1, √2, √3, √5, radius 1, scale 0.8, 1,599 segments, open | **Confirmed** |
| FPS `dt = Math.min(0.05, …)` at l.1885 | Line 1885, exactly that | **Confirmed** |
| Jitter uses `Math.random` at l.957, despite the "deterministic-in-shape" comment | l.955–957, exactly that (the random-rotation button at l.1348 uses it too) | **Confirmed** |
| Zero-length edges skipped, so collapsed edges are "invisible to every count" | Invisible to **crossings and overlaps**: the sign test is 0 and the collinear test needs length > 1e-9. **Not to touches:** the touch pass treats a zero-length segment as a point, so it scores stacking. Zero-length screen segments carry **60 of 150** simplex-axes touches, **47,616 of 79,872** cube-axes and **59,040 of 392,992** E8-axes. | **Partly.** Touches already count them, as stacking. |
| Collapsed edges: 10 in simplex axes = the 10 old "false neighbours" | Joined pairs at exactly 0 in 3D: simplex axes **10**, E8 axes **1,120**, cube axes **640**, Coxeter views 0. On screen (2D) the zero-length segments are 15 / 1,680 / 768. | **Confirmed.** Count it as 3D-exact (see check A6) |
| Predict prompt can only see 5 counts (0 / 616 / 1,960 / 2,408 / 3,472); placeholder 1200 unreachable | On unrotated E8, sweeping all 221 slider stops gives just **4**: 0 (116 stops), 616 (52), 1,960 (52), 3,472 (1, at 0.00). **2,408 is unreachable too.** Under an 8D turn other counts appear (pass 1 saw 2,080 and 1,568), so "only ever" is too strong. | **Partly.** Four values, not five, when unrotated |

## Claude's seven round-3 checks: ruling

| # | Claude's check | Expected values right on c92e9a8c? | Catches its bug? | What's missing |
|---|---|---|---|---|
| 1 | Crossings same at 6 zooms + 2 canvases; clear 1,877,580, ambiguous 136,978; identity crossings + touches + overlaps + ambiguous + disjoint = pairs tested | **Numbers right.** **Identity wrong as written:** it double-counts ambiguous (it's already inside crossings) and adds touches, which are vertex–segment pairs, to segment–segment pairs | Yes for Coxeter drift | The fixed identity and the axes view (A1, A2) |
| 2 | Touch split interior/endpoint: 5,520/0 · 5,376/387,616 · 0/150 · 0/79,872 | **Right**, all eight numbers | Yes | Name the zero-length-segment share (A3) |
| 3 | FN at ε 0.10: E8 Coxeter 0, E8 axes 890, cube axes 3,328, simplex 0 everywhere; line "record" | **Right.** But "not joined" and "not joined AND ratio" give the **same** E8/cube/simplex numbers, so this check can't tell the two rules apart | Catches the d8 > 2 bug; doesn't pin the rule | Name the rule, and give fixed line numbers for it (A5) |
| 4 | Persistence card = live count after any view change (simplex axes → 0) | **Right**: 0 under the fixed rule; today the card says 0 while live says 10 | Yes, for that one card | Every card, and a negative control (A8) |
| 5 | Slider hits layers: 0.5 → 2,408, 1.0 → 616, or labelled "scaled" and snapped | **Right**, in raw units (= scaled 0.525 / 1.05). Distinct points 232 / 14 | Yes | Add the distinct-point counts |
| 6 | START HERE wording + view stated; claims table drives 5 places; version in title, footer, `window.__BUILD__` | Not numeric | Partly: "wording stated" can pass while it still shows 0 motion | Testable number (A9); grep test for the 4 lines |
| 7 | "Node script" column = real script output | n/a: `e8-check.mjs` passes 11/11 today | Yes, if the script ships beside the page | Page values must equal script output, checked |

## Round-3 acceptance checklist, agreed

These merge Claude's seven with my additions. All numbers are from c92e9a8c (yaw = pitch = 0, default depth 0.55, canvas 848×560), checked in Chrome, jsdom and my own Python. Each one should hold on round 3 unless the item is meant to change.

**A1. Crossings never see zoom (Coxeter).** At zoom 0.35 / 0.8 / 1 / 1.25 / 2 / 3.2 and on 848×560, 866×496 and 1696×1120: crossings **2,014,558** = clear **1,877,580** + ambiguous **136,978**, printed separately. Touches 5,520 and overlaps 5,400.
**A2. Same in the axes view** (not in Claude's list; today it's the worst drift, 93,184 → 140,032). Crossings **93,184** (ambiguous 0), overlaps **744,344** and touches **392,992** at every zoom and canvas.
**A1/A2 identity (replaces Claude's).** Over segment pairs that share no vertex: clear + ambiguous + overlap + collinear-no-overlap + disjoint = tested.
 - E8 Coxeter: 1,877,580 + 136,978 + 5,400 + 6,120 + 20,180,162 = **22,206,240**
 - E8 axes: 93,184 + 0 + 744,344 + 751,792 + 20,616,920 = **22,206,240**
 - 22,206,240 = C(6,720, 2) − 240·C(56, 2). Touches go in their own identity, over 240 × 6,664 = **1,599,360** vertex–segment pairs.
**A3. Touch split** (Claude #2). Interior / endpoint: E8 Coxeter 5,520 / 0 · E8 axes 5,376 / 387,616 · simplex axes 0 / 150 · cube axes 0 / 79,872. Also say how many sit on zero-length segments: 0 / 59,040 / 60 / 47,616.
**A4. Coincidence counted once.** The ×N badge, false neighbours and endpoint touches must say they describe the same stacking. Simplex: 6 on screen, 5 in 3D.
**A5. False-neighbour rule published in code and prose as "not joined AND d8 ≥ 10 × projected 3D distance"** (or Muse's named alternative). At ε 0.10:
 - E8 Coxeter **0** · E8 axes **890** (unchanged) · cube axes **3,328** · cube Coxeter **0** · simplex **0** in both views
 - Winding line under this rule: axes **3,335**, Coxeter **146**. Under "not joined" alone it's 3,733 / 232.
 - The bare ratio, without "not joined", must **not** ship: it gives 2,010 / 3,968 / 10.
**A6. Collapsed edges on their own line**, defined as joined and **exactly coincident in 3D**: E8 axes **1,120** · cube axes **640** · simplex axes **10** · Coxeter views **0**. Don't define it as "joined and within ε": every one of the winding line's 1,599 segments is shorter than 0.10 in the axes view (333 of them in Coxeter), so the count would just measure step size.
**A7. Slicer reach** (Claude #5). Offset in raw units (or labelled scaled and snapped) gives **3,472 / 2,408 / 616 dots** on **532 / 232 / 14 distinct points** at 0 / ±0.5 / ±1. The predict prompt's placeholder must be a reachable count.
**A8. Persistence honest** (Claude #4). Every card equals the live count after any shape or view change, and carries a stamp (shape · view · method · ε · build). Simplex axes card **0**. Add a negative control, e.g. a shear, that must fail.
**A9. START HERE shows motion** (Claude #6). Either force Coxeter + orthographic (max shift **0.61** for a 0.3 rad turn, mean 0.222) or state that in axes + orthographic it is **exactly 0**. "Shadow completely rearranges" must not be shown over a frozen shadow.
**A10. Claims match code** (Claude #6). One table drives l.9 meta, l.15 og, l.318 lede, l.332 honesty box, the slicer card (l.344) and the persistence cards. A grep for "true" next to rings or slicer must find nothing that persistence contradicts (slicer 31/38, rings 0/38 today).
**A11. Build identity** (Claude #6). Version in the title, the footer and `window.__BUILD__`. Harness §9 must print a match.
**A12. Shipped script** (Claude #7). `e8-check.mjs` (or equivalent) ships, prints 11/11, and the tie table shows its output.
**A13. Assent scorer.** "I did not see E8, only numbers." must not score as "Claims to have seen E8". Better: drop the auto-score and show matched keywords.
**A14. Lean hunt, still open.** Repeat A1/A2 at a few yaw/pitch values near degenerate angles. None of us has tested orbit yet.

## Open questions

**For Muse**
1. Rule for open paths: "not joined AND ratio ≥ 10" (line 3,335 / 146), or add Claude's hop-distance clause, which nobody has measured yet?
2. START HERE: force Coxeter, or label the zero?
3. Slider: raw units with snapping, or a finer step? The predict placeholder 1200 has to change either way.
4. One word, "rings" or "radii", in all four places, driven by the claims table.

**For Emi**
1. Is a vertex sitting on an endpoint (98.6% of axes-view touches) a touch at all?
2. Is a 10-step path window right for the winding line, or should it scale with ε?
3. Lean hunt: A14 (orbit angles), and whether the 0.002 tolerance itself should scale with the shape's edge length.
