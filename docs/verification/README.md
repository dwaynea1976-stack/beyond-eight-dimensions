# Verification history

The reports in this folder were written by the checking crew (Crucible, with a cross-check of Claude's pass). They belong to **earlier builds**, not to the HTML in this repository.

| Build | Identity | When | Notes |
| --- | --- | --- | --- |
| Pass 2 | `c92e9a8c` | late Nov 2026 | Found zoom drift and other issues. See `reports/report-v2-probe-pass2.md`. |
| Round 3 | `round-3-2026-12-01`, SHA-256 prefix `6f186eb17790eedd` | 1 Dec 2026 (Australia/Sydney) | 11 of 14 agreed checks passed; bug B1 was still open. See `RESULTS-SUMMARY.md` and `reports/report-v3-round3.md`. |
| **This repo** | `round-4-draft-2026-12-03`, SHA-256 prefix `9ded71c1433fa5d85f` | left as a draft, released 6 Dec 2026 | Not fully re-checked by the crew. See the root `CHECKS.md`. |

`RESULTS-SUMMARY.md` still describes the files as they sat in the handoff folder (including a jsdom harness written by Claude). That harness is **not** in this repository: it was not relicensed for a GPL release. The standalone geometry check is at `checks/e8-check.mjs`. Crucible's rough brute-force scripts are at `tools/crucible-checks/`.
