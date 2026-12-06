# Crucible's brute-force scripts

These are **rough working tools**, not polished software. Crucible used them to dump page states and recount detection buckets independently of the page's own grid.

- `drive.mjs` — opens a local HTML file in headless Chrome (Playwright) and dumps detector output. Expects `playwright-core`, a Chrome/Chromium binary, and a JSON list of scenes.
- `brute3.py` — recounts crossings, overlaps, touches and related buckets in O(E²) with NumPy, from a dump written by `drive.mjs`.
- `gridmiss.py` — isolates the round-3 B1 grid-cell miss (overlapping collinear segments that never shared a hash cell).

They are included so others can repeat, or improve on, the independent recount. They may need small path or dependency tweaks on a new machine. They are released under the same GPL-3.0 licence as the rest of this repository.
