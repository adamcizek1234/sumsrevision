// Leiden "Pelvic floor and perineum" .glb -> one mesh set (mesh/lumc.*), in cm. node extract-lumc.js pelvicfloor.glb
// The file is Draco-compressed, so Google's decoder unpacks it in a headless browser (Playwright). Same body and position as the Z-Anatomy meshes.
const fs = require("fs"), path = require("path"), { chromium } = require(process.env.PLAYWRIGHT || process.env.HOME + "/.local/lib/node_modules/@playwright/cli/node_modules/playwright-core");
const out = path.join(__dirname, "mesh", "lumc"), V = [], I = [], idx = []; let nv = 0, ni = 0;
const KIND = [[/^Bones/, "sk"], [/^Cartilages/, "cart"], [/^Ligaments/, "jo"], [/^Muscles/, "mu"], [/^Arteries/, "va"], [/^Veins/, "vein"], [/^Nerves/, "ne"], [/./, "vi"]];
(async () => {
  const f = fs.readFileSync(process.argv[2]), jl = f.readUInt32LE(12), j = JSON.parse(f.toString("utf8", 20, 20 + jl)), bin = 20 + jl + 8, group = {};
  for (const n of j.nodes) for (const c of n.children || []) group[c] = n.name;
  const b = await chromium.launch(), p = await b.newPage(); await p.goto("about:blank"); await p.addScriptTag({ url: "https://www.gstatic.com/draco/versioned/decoders/1.5.7/draco_decoder.js" }); await p.evaluate(async () => { window.D = await DracoDecoderModule({}); });
  for (const [k, nd] of j.nodes.entries()) { if (nd.mesh == null || /overlay/.test(nd.name)) continue; if (nd.matrix || nd.translation || nd.rotation || nd.scale) throw new Error("transform on " + nd.name);
    const pr = j.meshes[nd.mesh].primitives[0], x = pr.extensions.KHR_draco_mesh_compression, bv = j.bufferViews[x.bufferView], o = bin + (bv.byteOffset || 0);
    const r = await p.evaluate(({ s, pid }) => { const a = Uint8Array.from(atob(s), c => c.charCodeAt(0)), d = new D.Decoder(), bf = new D.DecoderBuffer(); bf.Init(new Int8Array(a.buffer), a.length); const m = new D.Mesh(), st = d.DecodeBufferToMesh(bf, m); if (!st.ok()) throw Error(st.error_msg()); const fa = new D.DracoFloat32Array(); d.GetAttributeFloatForAllPoints(m, d.GetAttributeByUniqueId(m, pid), fa); const v = [], t = [], ia = new D.DracoInt32Array(); for (let i = 0; i < fa.size(); i++) v.push(fa.GetValue(i)); for (let i = 0; i < m.num_faces(); i++) { d.GetFaceFromMesh(m, i, ia); t.push(ia.GetValue(0), ia.GetValue(1), ia.GetValue(2)); } return { v, t }; }, { s: f.subarray(o, o + bv.byteLength).toString("base64"), pid: x.attributes.POSITION });
    const A = j.accessors[pr.attributes.POSITION]; if (r.v.length / 3 !== A.count || r.t.length !== j.accessors[pr.indices].count) throw new Error("counts differ on " + nd.name);
    r.v.forEach((q, i) => { if (q < A.min[i % 3] - 1e-3 || q > A.max[i % 3] + 1e-3) throw new Error("out of range on " + nd.name); });
    // weld vertices that share a position, so shading is smooth
    const vs = [], tr = [], seen = new Map(), map = []; for (let i = 0; i < r.v.length; i += 3) { const q = [0, 1, 2].map(z => r.v[i + z] * 100), key = q.map(z => Math.round(z * 2000)).join(); if (!seen.has(key)) { seen.set(key, vs.length / 3); vs.push(...q); } map.push(seen.get(key)); }
    for (let i = 0; i < r.t.length; i += 3) { const [a, c, d] = [0, 1, 2].map(z => map[r.t[i + z]]); if (a !== c && c !== d && a !== d) tr.push(a, c, d); }
    const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; vs.forEach((q, i) => { lo[i % 3] = Math.min(lo[i % 3], q); hi[i % 3] = Math.max(hi[i % 3], q); });
    idx.push({ name: nd.name.trim(), k: KIND.find(z => z[0].test(group[k] || ""))[1], v0: nv, nv: vs.length / 3, i0: ni, ni: tr.length, lo: lo.map(z => +z.toFixed(2)), hi: hi.map(z => +z.toFixed(2)), up: [] }); V.push(Float32Array.from(vs)); I.push(Uint32Array.from(tr)); nv += vs.length / 3; ni += tr.length; }
  await b.close(); fs.writeFileSync(out + ".v", Buffer.concat(V.map(z => Buffer.from(z.buffer)))); fs.writeFileSync(out + ".i", Buffer.concat(I.map(z => Buffer.from(z.buffer)))); fs.writeFileSync(out + ".json", JSON.stringify(idx)); console.log(idx.length, "meshes", nv, "vertices", ni / 3, "triangles");
})().catch(e => { console.error(e); process.exit(1); });
