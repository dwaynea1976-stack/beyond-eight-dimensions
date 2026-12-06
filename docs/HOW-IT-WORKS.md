# How it works

A short plain account of the maths and the pipeline, as implemented in `index.html`.

## Keep the object exact in 8D

The page is not a 3D model of a higher-dimensional shape. It holds exact 8-dimensional coordinates first, then folds them down to a picture. The picture is labelled as an aid. What you can trust is whatever still holds after the folding is changed: a different view, a turn in a hidden plane, or a different slice.

Four point sets can be loaded:

**E8 (Gosset 4₂₁).** 112 integer roots — all permutations of (±1, ±1, 0, 0, 0, 0, 0, 0) — plus 128 half-integer “spinor” roots, all points of the form (±½)^8 with an even number of minus signs. That is 240 roots. Two roots are joined when their squared distance is 2 (they sit √2 apart), which gives 6,720 edges and degree 56 at every root. A filter can show only the 112 integer (D8) roots or only the 128 spinor roots. The page scales E8 by 1.05 for display; the slicer tie-table and `e8-check.mjs` use unscaled coordinates.

**The 8-cube (octeract).** All 256 sign combinations of (±1, …, ±1). Vertices are joined when they differ in exactly one coordinate (1,024 edges).

**The 8-simplex.** Nine points of a regular simplex, built in R⁹ on the hyperplane whose coordinates sum to zero, then read in an orthonormal basis of that hyperplane. Every vertex is joined to every other (36 edges).

**The winding line (not a torus).** The curve

> p(t) = (cos t, sin t, cos(√2 t), sin(√2 t), cos(√3 t), sin(√3 t), cos(√5 t), sin(√5 t))

sampled at t = 0.055 · i for i = 0…1599 and joined in order. The frequency ratios are irrational, so the line never closes. There is no segment from the last point back to the first: 1,600 points, 1,599 segments, an open arc on a 4-torus sitting in 8D.

## Folding: rotate, then project, then draw

Each frame does the same work:

1. Start from the exact 8D points (optionally with a little jitter, and optionally filtered to one E8 family).
2. Apply a rotation in any of the 28 coordinate planes of SO(8) — one plane for each pair of the eight axes. “Start here” turns E8 in the hidden plane x₄–x₈.
3. Project 8D down to 3D, in one of two *views* and one of two *methods*.
4. Apply a 3D camera (yaw and pitch) and draw the result in 2D on a canvas, with zoom.

**Views.** *Coxeter plane* (the Petrie view): for E8 this is the true Coxeter plane, not a stand-in. The page builds the Coxeter element c = s₁s₂…s₈ from the eight simple roots, using the reflection s(x) = x − (x · α)α (valid because every E8 root has α·α = 2). c has order 30. A discrete Fourier projection isolates the eigenvector for exponent 1; its real and imaginary parts span the plane. The eight E8 Coxeter exponents (1, 7, 11, 13, 17, 19, 23, 29) appear in the footer. Projecting the 240 roots onto this plane gives the classic picture of 8 rings of 30 — the orbits of c itself. *First three axes* is simpler: it just reads x₁, x₂, x₃.

**Methods.** *Orthographic* is a flat read-off of the chosen 3D frame. *Nested perspective* collapses one dimension at a time; a depth slider sets how hard that collapse is.

## The 8D slicer

The slicer is a 7-dimensional cut: it looks at a hyperplane of constant x₈ (plus a half-thickness for the drawn band). It is computed on the 8D points *before* projection. The gold-dot tie rule is:

- a strict sign change across the plane → one dot at the crossing
- exactly one endpoint on the plane → one dot at that endpoint, counted once
- both endpoints on the plane → zero dots (the edge lies flat in the plane, contained, not crossing)

The page also counts touching edges, flat edges, and distinct crossing points in 8D. A live table compares those counts, at unscaled offsets 0, ±0.5, ±1 and 0.3, with the output of `e8-check.mjs`. The position slider snaps to E8’s vertex layers.

## What the shadow hides and invents

A detection pass audits the *picture*, not the 8D object. Counts are in projected-coordinate units, with a tolerance of 0.002, never in pixels, so zoom should not change them.

- **Crossings.** Proper crossings of two segments that share no vertex, including a “within tolerance” bucket when an endpoint lies within 0.002 of the other segment.
- **Overlaps and collinear pairs.** Collinear segments that share a stretch of length, versus collinear segments that do not.
- **Touches.** A segment passing through a vertex, split into interior, endpoint and degenerate cases.
- **Collapsed edges.** An edge whose two ends coincide in 3D (length within the same 0.002 tolerance).
- **False neighbours.** A vertex pair that is *not* joined by an edge, yet its 8D distance is at least ten times its projected 3D distance (or the projected distance is exactly zero). The page also plots that count as a curve over ε from 0.01 to 0.20, with the default at ε = 0.10.
- **Distortion ledger.** For each edge, the ratio of projected 3D length to true 8D length, stored separately for orthographic and nested-perspective methods.

The detector buckets segment pairs in a spatial hash so the 6,720-edge case stays usable. In round 3 that hash missed some collinear overlaps near a camera half-turn (bug B1), because cell lookup was not padded by the tolerance. This draft includes an attempted fix: cells are padded by 0.002 on insertion. See `CHECKS.md`.

## Persistence

A “re-run the persistence test” button applies 38 rotations and asks which readings still match: vertex and edge counts, false-neighbour counts, and, for E8, the Coxeter ring radii. The page is explicit that some quantities computed from the exact 8D numbers (drawn ring radii, slicer counts, projected coordinates) are nonetheless view-dependent.

## The checker

`checks/e8-check.mjs` is a standalone Node script with no dependencies and no file or network access. It rebuilds E8 and the 8-cube from the same definitions and checks the published anchors: 240 roots, 6,720 edges, degree 56, shells 1/56/126/56/1, the slicer counts above, and coincident pairs in the first-three-axes view. Run it with `node checks/e8-check.mjs`. It does not load `index.html`; the page carries a hand-copied copy of its output and compares live slicer counts against that table at boot.
