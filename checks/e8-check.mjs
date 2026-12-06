// e8-check.mjs — standalone geometry check for the Beyond Eight Dimensions probe.
// Pure maths: builds E8 and the 8-cube from their definitions and checks the
// numbers the page publishes. No imports, no file or network access.
// The page's tie table (E8CHECK_OUTPUT) carries this script's output, and the
// page's live counts are compared against it at boot.
// Run: node e8-check.mjs   (exit 0 when all 11 checks pass, 1 otherwise)

function buildE8(){
  const pts = [];
  // Integer roots: (±1,±1,0,0,0,0,0,0) and permutations — 112.
  for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++)
    for (const a of [1, -1]) for (const b of [1, -1]){
      const p = [0, 0, 0, 0, 0, 0, 0, 0]; p[i] = a; p[j] = b; pts.push(p);
    }
  // Spinor roots: (±1/2, ..., ±1/2) with an even number of minus signs — 128.
  for (let m = 0; m < 256; m++){
    const p = [];
    let minus = 0;
    for (let k = 0; k < 8; k++){ const s = (m >> k) & 1 ? -0.5 : 0.5; if (s < 0) minus++; p.push(s); }
    if (minus % 2 === 0) pts.push(p);
  }
  return pts;
}

function buildCube(){
  const pts = [];
  for (let m = 0; m < 256; m++){
    const p = [];
    for (let k = 0; k < 8; k++) p.push((m >> k) & 1 ? 1 : -1);
    pts.push(p);
  }
  return pts;
}

// Edges are pairs at the given squared distance: 2 for E8 (roots √2 apart),
// 4 for the cube (vertices 2 apart along one axis).
function edgesOf(pts, d2target){
  const edges = [];
  for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++){
    let d2 = 0;
    for (let k = 0; k < 8; k++){ const d = pts[i][k] - pts[j][k]; d2 += d * d; }
    if (Math.abs(d2 - d2target) < 1e-9) edges.push([i, j]);
  }
  return edges;
}

// The tie rule, mirrored line for line from the page (and from the page's
// sliceDotF / countSliceDots): strict sign change -> one dot at the
// crossing; exactly one endpoint exactly on the plane -> one dot at that
// endpoint, counted once; BOTH endpoints exactly on the plane -> ZERO
// dots (the edge lies flat in the plane, contained, not crossing).
function sliceDotF(sa, sb){
  if (sa === 0 && sb === 0) return -1;
  if ((sa < 0 && sb > 0) || (sa > 0 && sb < 0)) return sa / (sa - sb);
  if (sa === 0) return 0;
  if (sb === 0) return 1;
  return -1;
}

// Returns [dots, touching, flat, distinct]: distinct counts crossing
// POINTS in 8D, so edges meeting at one vertex on the plane count once.
function countSliceDots(pts, edges, offset){
  let dots = 0, touching = 0, flat = 0, distinct = 0;
  const seen = new Set();
  for (const [a, b] of edges){
    const sa = pts[a][7] - offset, sb = pts[b][7] - offset;
    if (sa === 0 || sb === 0) touching++;
    if (sa === 0 && sb === 0) flat++;
    const f = sliceDotF(sa, sb);
    if (f >= 0){
      dots++;
      let key = "";
      for (let k = 0; k < 8; k++){
        const v = pts[a][k] + (pts[b][k] - pts[a][k]) * f;
        key += (k ? "," : "") + v.toFixed(9);
      }
      if (!seen.has(key)){ seen.add(key); distinct++; }
    }
  }
  return [dots, touching, flat, distinct];
}

// Pairs coincident in the first-three-axes view (first three coordinates
// exactly equal), split into joined (an edge) and not joined.
function coincidentPairs(pts, edges){
  const adj = new Set(edges.map(([a, b]) => Math.min(a, b) + "_" + Math.max(a, b)));
  let joined = 0, notJoined = 0;
  for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++){
    if (pts[i][0] === pts[j][0] && pts[i][1] === pts[j][1] && pts[i][2] === pts[j][2]){
      if (adj.has(i + "_" + j)) joined++; else notJoined++;
    }
  }
  return [notJoined, joined];
}

function hamming(a, b){
  let h = 0;
  for (let k = 0; k < 8; k++) if (a[k] !== b[k]) h++;
  return h;
}

const results = [];
function check(name, got, want){
  const ok = JSON.stringify(got) === JSON.stringify(want);
  results.push(ok);
  console.log((ok ? "PASS" : "FAIL") + "  " + name + ": got " + JSON.stringify(got) + ", want " + JSON.stringify(want));
  return ok;
}

console.log("e8-check.mjs — standalone geometry check for the Beyond Eight Dimensions probe");

const e8 = buildE8();
const e8Edges = edgesOf(e8, 2);
check("1. E8 roots", e8.length, 240);
check("2. E8 edges", e8Edges.length, 6720);

const deg = new Array(e8.length).fill(0);
for (const [a, b] of e8Edges){ deg[a]++; deg[b]++; }
check("3. E8 degree (every root)", [Math.min(...deg), Math.max(...deg)], [56, 56]);

const ref = [1, 1, 0, 0, 0, 0, 0, 0];
const shells = { "-2": 0, "-1": 0, "0": 0, "1": 0, "2": 0 };
for (const p of e8){
  let d = 0;
  for (let k = 0; k < 8; k++) d += p[k] * ref[k];
  shells[String(d)]++;
}
check("4. E8 shells (dot products with (1,1,0,0,0,0,0,0), dots -2/-1/0/1/2)",
  [shells["-2"], shells["-1"], shells["0"], shells["1"], shells["2"]], [1, 56, 126, 56, 1]);

check("5. slicer offset 0 [dots, touching, flat, distinct]", countSliceDots(e8, e8Edges, 0), [3472, 3864, 840, 532]);
const atP05 = countSliceDots(e8, e8Edges, 0.5), atM05 = countSliceDots(e8, e8Edges, -0.5);
check("6. slicer offset ±0.5 [dots, touching, flat, distinct]",
  [atP05, atM05], [[2408, 2912, 672, 232], [2408, 2912, 672, 232]]);
const atP1 = countSliceDots(e8, e8Edges, 1.0), atM1 = countSliceDots(e8, e8Edges, -1.0);
check("7. slicer offset ±1 [dots, touching, flat, distinct]",
  [atP1, atM1], [[616, 700, 84, 14], [616, 700, 84, 14]]);
check("8. slicer offset 0.3 [dots, touching, flat, distinct]", countSliceDots(e8, e8Edges, 0.3), [1960, 0, 0, 1960]);

const [e8NotJoined, e8Joined] = coincidentPairs(e8, e8Edges);
check("9. E8 axes coincident pairs, not joined", e8NotJoined, 890);
check("10. E8 axes coincident pairs, joined", e8Joined, 1120);

const cube = buildCube();
const cubeEdges = edgesOf(cube, 4);
const [cubeNotJoined, cubeJoined] = coincidentPairs(cube, cubeEdges);
const cubeAdj = new Set(cubeEdges.map(([a, b]) => Math.min(a, b) + "_" + Math.max(a, b)));
let cubeHamming2 = 0;
for (let i = 0; i < cube.length; i++) for (let j = i + 1; j < cube.length; j++){
  if (cube[i][0] === cube[j][0] && cube[i][1] === cube[j][1] && cube[i][2] === cube[j][2] &&
      !cubeAdj.has(i + "_" + j) && hamming(cube[i], cube[j]) === 2) cubeHamming2++;
}
check("11. cube axes coincident pairs, not joined (of which Hamming-2)",
  [cubeNotJoined, cubeHamming2], [3328, 1280]);

const passed = results.filter(Boolean).length;
console.log(passed + "/" + results.length + " checks passed");
process.exit(passed === results.length ? 0 : 1);
