// Binary FBX -> world-space triangle meshes. node extract.js <file.fbx> <outprefix>
const fs = require("fs"), zlib = require("zlib"), path = require("path");
const [, , file, out] = process.argv, b = fs.readFileSync(file), ver = b.readUInt32LE(23), big = ver >= 7500, hs = big ? 25 : 13;
const rd = p => big ? Number(b.readBigUInt64LE(p)) : b.readUInt32LE(p), sz = big ? 8 : 4;
function prop(p) {
  const t = String.fromCharCode(b[p]); p++;
  switch (t) {
    case "Y": return [b.readInt16LE(p), p + 2]; case "C": return [b[p], p + 1]; case "I": return [b.readInt32LE(p), p + 4];
    case "F": return [b.readFloatLE(p), p + 4]; case "D": return [b.readDoubleLE(p), p + 8]; case "L": return [Number(b.readBigInt64LE(p)), p + 8];
    case "S": case "R": { const n = b.readUInt32LE(p); return [t === "S" ? b.toString("utf8", p + 4, p + 4 + n) : null, p + 4 + n]; }
  }
  const n = b.readUInt32LE(p), enc = b.readUInt32LE(p + 4), cl = b.readUInt32LE(p + 8); p += 12;
  const at = p; return [{ t, n, get() { let r = b.subarray(at, at + cl); if (enc) r = zlib.inflateSync(r); r = new Uint8Array(r).buffer; return t === "d" ? new Float64Array(r) : t === "f" ? new Float32Array(r) : t === "i" ? new Int32Array(r) : new Uint8Array(r); } }, p + cl];
}
function node(p) {
  const end = rd(p), np = rd(p + sz), nl = b[p + 3 * sz]; if (!end) return [null, p + hs];
  const name = b.toString("latin1", p + hs, p + hs + nl); let q = p + hs + nl; const props = [], kids = [];
  for (let i = 0; i < np; i++) { const r = prop(q); props.push(r[0]); q = r[1]; }
  while (q < end) { const r = node(q); q = r[1]; if (!r[0]) break; kids.push(r[0]); }
  return [{ name, props, kids }, end];
}
const top = {}; for (let p = 27; p < b.length;) { const r = node(p); if (!r[0]) break; top[r[0].name] = r[0]; p = r[1]; }
const kid = (n, k) => n.kids.find(x => x.name === k);
const p70 = n => Object.fromEntries((kid(n, "Properties70") || { kids: [] }).kids.map(p => [p.props[0], p.props.slice(4)]));
const gs = p70(top.GlobalSettings); console.log(path.basename(file), "up", gs.UpAxis, gs.UpAxisSign, "front", gs.FrontAxis, gs.FrontAxisSign, "unit", gs.UnitScaleFactor);
const models = new Map(), geoms = new Map();
for (const o of top.Objects.kids) { if (o.name === "Model") models.set(o.props[0], { id: o.props[0], name: o.props[1].split("\0")[0], type: o.props[2], p: p70(o) }); if (o.name === "Geometry") geoms.set(o.props[0], o); }
for (const c of top.Connections.kids) { const [k, a, d] = c.props; if (k !== "OO") continue; if (models.has(a) && models.has(d)) models.get(a).parent = models.get(d); if (geoms.has(a) && models.has(d)) models.get(d).geom = geoms.get(a); }
const mul = (A, B) => { const r = new Array(16).fill(0); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) r[i * 4 + j] += A[i * 4 + k] * B[k * 4 + j]; return r; };
const T = ([x, y, z]) => [1, 0, 0, x, 0, 1, 0, y, 0, 0, 1, z, 0, 0, 0, 1], Sc = ([x, y, z]) => [x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1];
const Rm = ([x, y, z]) => { const d = Math.PI / 180, [cx, sx, cy, sy, cz, sz] = [Math.cos(x * d), Math.sin(x * d), Math.cos(y * d), Math.sin(y * d), Math.cos(z * d), Math.sin(z * d)];
  return mul(mul([cz, -sz, 0, 0, sz, cz, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], [cy, 0, sy, 0, 0, 1, 0, 0, -sy, 0, cy, 0, 0, 0, 0, 1]), [1, 0, 0, 0, 0, cx, -sx, 0, 0, sx, cx, 0, 0, 0, 0, 1]); };
const local = m => { const p = m.p; return mul(mul(mul(T(p["Lcl Translation"] || [0, 0, 0]), Rm(p.PreRotation || [0, 0, 0])), Rm(p["Lcl Rotation"] || [0, 0, 0])), Sc(p["Lcl Scaling"] || [1, 1, 1])); };
const world = m => m.w ||= m.parent ? mul(world(m.parent), local(m)) : local(m);
const V = [], I = [], idx = []; let nv = 0, ni = 0; const cache = new Map();
for (const m of models.values()) {
  if (!m.geom) continue;
  let g = cache.get(m.geom); if (!g) { const v = kid(m.geom, "Vertices"), pi = kid(m.geom, "PolygonVertexIndex"), ed = kid(m.geom, "Edges"); g = { v: v ? v.props[0].get() : [], pi: pi ? pi.props[0].get() : [] }; cache.set(m.geom, g); }
  const W = world(m), n = g.v.length / 3, v = new Float32Array(n * 3), lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  for (let i = 0; i < n; i++) { const x = g.v[i * 3], y = g.v[i * 3 + 1], z = g.v[i * 3 + 2]; for (let k = 0; k < 3; k++) { const q = W[k * 4] * x + W[k * 4 + 1] * y + W[k * 4 + 2] * z + W[k * 4 + 3]; v[i * 3 + k] = q; if (q < lo[k]) lo[k] = q; if (q > hi[k]) hi[k] = q; } }
  const tr = []; let poly = []; for (const r of g.pi) { if (r < 0) { poly.push(~r); for (let k = 1; k + 1 < poly.length; k++) tr.push(poly[0], poly[k], poly[k + 1]); poly = []; } else poly.push(r); }
  const up = []; for (let q = m.parent; q; q = q.parent) up.push(q.name);
  idx.push({ name: m.name, v0: nv, nv: n, i0: ni, ni: tr.length, lo: lo.map(x => +x.toFixed(3)), hi: hi.map(x => +x.toFixed(3)), up });
  V.push(v); I.push(Uint32Array.from(tr)); nv += n; ni += tr.length;
}
fs.writeFileSync(out + ".v", Buffer.concat(V.map(x => Buffer.from(x.buffer)))); fs.writeFileSync(out + ".i", Buffer.concat(I.map(x => Buffer.from(x.buffer)))); fs.writeFileSync(out + ".json", JSON.stringify(idx));
console.log(" meshes", idx.length, "verts", nv, "tris", ni / 3);
