/* ============================================================================
 * TOR Mods Wiki: the page backgrounds as real 3D scenes (second generation).
 * Every page has a scene built once in Blender (Assets/Branding/wiki_scenes_v2/
 * <page>.py on top of wlib2.py) and exported to assets/scenes/<page>.glb. The
 * light in there is baked: every vertex carries its colour, roughness and
 * metalness (COLOR_0) and the light that reaches it (_LIGHT), grounds and walls
 * carry a small baked picture. So the page needs no lights and no shadow maps;
 * a scene is about ten to thirty draw calls.
 * This module loads it and adds what lives in the browser: sky (stars, clouds,
 * moon, aurora), reflections on glossy floors, haze, smoke, halos, light beams,
 * snow, embers, sparks, fireworks, bats, eyes in the dark, a soft bloom, and it
 * moves the camera along the stations the scene brings ("cam_0" ... with
 * "cam_i_look") as you scroll.
 * Object names:  "spin_<axis>_<rpm>_*" turns, "bob_*" floats, "swing_<axis>_
 * <degrees>_<seconds>_*" swings, "pulse_<seconds>_<phase%>_*" grows and fades,
 * "path_<seconds>_<name>" follows the polyline of that name, "ghost*" floats.
 * Materials: "b_std" baked surface, "b_glass*" glass, "b_tex_*" baked picture,
 * "beam_*" light cone; "glow_*", "win_*", "neon_*", "screen_*" shine by
 * themselves (the first two flicker a little, "glow_beacon*" blinks).
 * The scene's extras hold halos, haze, emitters, paths and camera details.
 * bg3d.js keeps drawing the chapter emblem on its own transparent canvas above.
 * Motion needs FX on and no prefers-reduced-motion; otherwise one still frame
 * per scroll position. Without WebGL or the file the page stays as it was.
 * If a device is too slow, the picture steps down by itself (resolution, then
 * reflections, then the bloom).
 * window.TORSCENE drives the background-only view (app.js, the scene button in
 * the top bar): the page hides, the camera follows a position of its own
 * (slider, wheel, keys) or travels the path by itself (tour).
 * ==========================================================================*/
import * as THREE from "./vendor/three.module.min.js";
import { GLTFLoader } from "./vendor/GLTFLoader.js";

const doc = document;
const root = doc.documentElement;
const PAGE = doc.body.dataset.page || "home";
const mqReduce = matchMedia("(prefers-reduced-motion: reduce)");
const mqFine = matchMedia("(pointer: fine)");
const moving = () => root.dataset.fx !== "off" && !mqReduce.matches;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const TAU = Math.PI * 2;
let seedN = 20261226;                         // same scene on every visit
const rand = () => { seedN = (seedN * 1664525 + 1013904223) >>> 0; return seedN / 4294967296; };
const rnd = (a, b) => a + rand() * (b - a);

/* ------------------------------------------------------------- page setups
 * sky: [zenith, middle, horizon] · haze: [colour, density, falloff with height,
 * share of the sky colour, height it starts at] · glow: light around the moon or the sun
 * clouds: [amount, light colour, dark colour, scale] · env: brightness of the reflections
 * mirror: { y, k } reflecting floor · bloom: [strength, threshold] · occ: how fast
 * reflections vanish in dark corners · rim: soft light along the outlines */
export const CONFIG = {
  home: { sky: ["#010208", "#050a22", "#0a1a48"], haze: ["#0a1636", 0.0006, 0, 0.6, 0], exposure: 1.05, stars: 2600, starsAll: true,
    glow: { dir: [-0.62, 0.34, -0.7], col: "#ffdcae", p: [90, 0.5] }, nebula: [0.5, "#3a2a8c", "#0e6a8c"],
    env: 1.0, occ: 2.2, rim: ["#6fa4ff", 0.35], bloom: [0.5, 1.0], grade: [1.04, "#04060e"] },
  coldcase: { sky: ["#030a1e", "#0c2450", "#3a5f94"], haze: ["#4d73a8", 0.0085, 0.05, 0.75, 0], exposure: 1.0, stars: 1500,
    glow: { dir: [0.52, 0.285, -0.76], col: "#cfe2ff", p: [30, 0.3] }, moon: { dir: [0.52, 0.285, -0.76], size: 40, col: "#f4f7ff" },
    aurora: ["#30f0a0", "#5a6cff", 0.5], clouds: [0.25, "#31507c", "#0c1c3c", 1.6],
    env: 0.9, occ: 1.6, rim: ["#a8c8ff", 0.22], bloom: [0.55, 1.0], mirror: { y: 0.02, k: 0.8 }, grade: [1.05, "#050a16"],
    snow: { n: 2600, area: [70, 26, 90], at: [0, 0, -20], size: 0.075, fall: 1.0 } },
  chance: { sky: ["#0a0406", "#1a080b", "#2a0e0c"], haze: ["#5a2018", 0.012, 0, 0.2, 0], exposure: 1.05, stars: 0,
    env: 1.0, occ: 2.0, rim: ["#ffb27a", 0.3], bloom: [0.5, 1.0], mirror: { y: 0, k: 0.75 }, grade: [1.05, "#0c0406"],
    mote: { n: 320, area: [14, 4.6, 18], at: [0, 0.3, -1], size: 0.02, rise: 0.05, col: "#ffcf8a", i: 0.9 } },
  useful: { sky: ["#0a0c14", "#16161e", "#2a1e18"], haze: ["#7a5236", 0.008, 0, 0.2, 0], exposure: 1.05, stars: 0,
    env: 1.0, occ: 2.0, rim: ["#ffd0a0", 0.25], bloom: [0.5, 1.0], mirror: { y: 0, k: 0.35 }, grade: [1.03, "#0a0808"],
    mote: { n: 300, area: [12, 4.4, 15], at: [0, 0.3, 2], size: 0.018, rise: 0.05, col: "#ffd6a0", i: 0.8 } },
  hosttools: { sky: ["#02061a", "#0a1c46", "#2c5890"], haze: ["#2c5088", 0.0028, 0.03, 0.7, -14], exposure: 1.05, stars: 1300,
    glow: { dir: [0.42, 0.24, -0.87], col: "#bcd4ff", p: [40, 0.35] }, moon: { dir: [0.42, 0.24, -0.87], size: 34, col: "#e6eeff" }, clouds: [0.22, "#2a4a80", "#0a1838", 1.3],
    env: 1.0, occ: 1.8, rim: ["#7ac8ff", 0.35], bloom: [0.5, 1.0], mirror: { y: 0, k: 0.7 }, grade: [1.04, "#040814"],
    mote: { n: 200, area: [13, 4.2, 14], at: [0, 0.3, 2], size: 0.016, rise: 0.05, col: "#9ad8ff", i: 0.7 } },
  unknowns: { sky: ["#07031a", "#12082e", "#1e0f44"], haze: ["#3a1f78", 0.012, 0, 0.2, 0], exposure: 1.05, stars: 0,
    env: 1.0, occ: 2.0, rim: ["#c8a0ff", 0.35], bloom: [0.5, 1.0], mirror: { y: 0, k: 0.7 }, grade: [1.05, "#080414"],
    mote: { n: 320, area: [10, 6, 20], at: [0, 0.3, 1], size: 0.02, rise: 0.05, col: "#d8b8ff", i: 0.9 } },
  nightfall: { sky: ["#02040e", "#0a1630", "#24406a"], haze: ["#2a4468", 0.02, 0.10, 0.7, 0], exposure: 1.1, stars: 1300,
    glow: { dir: [-0.50, 0.215, -0.84], col: "#cfe0ff", p: [26, 0.4] }, moon: { dir: [-0.50, 0.215, -0.84], size: 96, col: "#eef3ff" }, clouds: [0.35, "#34507c", "#0a1426", 1.4],
    env: 0.8, occ: 1.8, rim: ["#9ac0ff", 0.3], bloom: [0.5, 1.0], grade: [1.0, "#04070e"], torch: { col: "#ffe2b4", i: 90, deg: 25, dim: [3, 0.3] },
    firefly: { n: 90, area: [22, 2.6, 26], at: [0, 0.4, -6], size: 0.05, rise: 0.8, col: "#c8ff7a", i: 2.4 }, ember: { n: 60, area: [1.2, 3.4, 1.2], at: [6.6, 0.5, -12.4], size: 0.045, rise: 0.8, col: "#ff9a40", i: 3 } },
  atlas: { sky: ["#0c0a18", "#1c1420", "#3a2420"], haze: ["#6a4438", 0.016, 0, 0.15, 0], exposure: 1.05, stars: 0,
    env: 1.0, occ: 1.8, rim: ["#ffd8a8", 0.28], bloom: [0.5, 1.0], mirror: { y: 0, k: 0.3 }, grade: [1.04, "#0a0708"],
    mote: { n: 340, area: [18, 6, 14], at: [0, 0.3, 0], size: 0.022, rise: 0.05, col: "#ffdca8", i: 0.8 } },
  halloween: { sky: ["#0c0620", "#2a1244", "#a04a30"], haze: ["#5a3468", 0.011, 0.07, 0.6, 0], exposure: 1.05, stars: 1200,
    glow: { dir: [0.40, 0.335, -0.85], col: "#ffd9a4", p: [22, 0.45] }, moon: { dir: [0.40, 0.335, -0.85], size: 104, col: "#ffeccc" }, clouds: [0.35, "#7a4a78", "#1e1030", 1.4],
    env: 0.9, occ: 1.8, rim: ["#d8a0ff", 0.3], bloom: [0.5, 1.0], grade: [1.04, "#0a0510"], bats: { center: [9, 0, -19], r: [7, 19], y: [9, 19], n: 20, s: 0.62 },
    firefly: { n: 60, area: [16, 2.4, 14], at: [-7, 0.4, -4], size: 0.05, rise: 0.8, col: "#8aff6a", i: 2.2 } },
  smokescreen: { sky: ["#05050e", "#0c0a1c", "#181230"], haze: ["#4a3a88", 0.018, 0.12, 0.2, 0], exposure: 1.05, stars: 0,
    env: 1.0, occ: 1.9, rim: ["#a8b0ff", 0.4], bloom: [0.5, 1.0], mirror: { y: 0, k: 0.8 }, grade: [1.05, "#060510"],
    mote: { n: 260, area: [17, 5.4, 16], at: [0, 0.3, 0], size: 0.02, rise: 0.06, col: "#c8c0ff", i: 0.8 } },
};
const CFG = CONFIG[PAGE];

const SKY_GLSL = /* glsl */`
uniform vec3 uTop, uMid, uLow, uGlowDir, uGlowCol; uniform vec2 uGlowP;
vec3 skyCol(vec3 d) {
  float h = d.y;
  vec3 c = mix(uLow, uMid, smoothstep(-0.03, 0.26, h));
  c = mix(c, uTop, smoothstep(0.12, 0.8, h));
  float g = max(dot(d, uGlowDir), 0.0);
  return c + uGlowCol * uGlowP.y * (pow(g, uGlowP.x) + 0.35 * pow(g, max(2.0, uGlowP.x * 0.12)));
}`;
const FOG_GLSL = /* glsl */`
uniform vec3 uFogC; uniform vec4 uFogP; varying vec3 vWp;
vec3 haze(vec3 c, float k) {
  vec3 d = vWp - cameraPosition; float L = length(d); vec3 n = d / max(L, 1e-4);
  float f = uFogP.y, dy = d.y * f, a = exp(-clamp((cameraPosition.y - uFogP.w) * f, -2.0, 30.0));
  float hf = abs(dy) > 1e-3 ? (1.0 - exp(-dy)) / dy : 1.0;
  float amt = 1.0 - exp(-L * uFogP.x * a * hf * k);
  vec3 s = skyCol(normalize(vec3(n.x, max(n.y, 0.015), n.z)));
  return mix(c, mix(uFogC, s, uFogP.z), clamp(amt, 0.0, 1.0));
}`;
const NOISE_GLSL = /* glsl */`
float h21(vec2 p) { p = fract(p * vec2(234.34, 435.345)); p += dot(p, p + 34.23); return fract(p.x * p.y); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++) { s += a * vn(p); p = p * 2.03 + 17.7; a *= 0.5; } return s; }`;

/* The models store points and triangles as differences in one deflate stream; the browser unpacks it by itself. */
function unpacker(parser) {
  const X = (parser.json.extensions || {}).SV_deflate; let all = null;
  const inflate = async () => {
    const bin = await parser.getDependency("buffer", 0), st = new Blob([new Uint8Array(bin, 0, X.byteLength)]).stream().pipeThrough(new DecompressionStream("deflate"));
    return new Uint8Array(await new Response(st).arrayBuffer());
  };
  return { name: "SV_deflate", loadBufferView(i) {
    const v = parser.json.bufferViews[i], x = v.extensions && v.extensions.SV_deflate;
    if (!X || !x) return null;
    all = all || inflate();
    return all.then((src) => {
      const { o, n, k, e } = x;
      if (!e) return src.slice(o, o + v.byteLength).buffer;
      const buf = new ArrayBuffer(v.byteLength), d = e === 1 ? new Uint8Array(buf) : e === 2 ? new Uint16Array(buf) : new Uint32Array(buf);
      for (let c = 0; c < k; c++) {
        let p = o + c * e * n, a = 0;
        for (let j = 0, w = c; j < n; j++, w += k, p++) {
          let z = src[p]; for (let q = 1; q < e; q++) z += src[p + q * n] * (q === 1 ? 256 : q === 2 ? 65536 : 16777216);
          a += z % 2 ? -(z + 1) / 2 : z / 2; d[w] = a; a = d[w];
        }
      }
      return buf;
    });
  } };
}

function boot() {
  if (!CFG) return;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "high-performance" }); } catch (e) { return; }
  const mob = innerWidth < 760 || matchMedia("(pointer: coarse)").matches;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = CFG.exposure || 1;
  renderer.info.autoReset = false;
  const canvas = renderer.domElement;
  canvas.id = "s3d";
  canvas.setAttribute("aria-hidden", "true");

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(44, 1, 0.1, 2400);
  const updates = [];                    // (t, dt) => void, all animated extras
  const C = (h) => new THREE.Color(h);
  const V = (a) => new THREE.Vector3(...a);

  /* ------------------------------------------------- values all materials share */
  const gl = CFG.glow || { dir: [0, 1, 0], col: "#000", p: [8, 0] }, rim = CFG.rim || ["#fff", 0], hz = CFG.haze;
  const U = {
    uTop: { value: C(CFG.sky[0]) }, uMid: { value: C(CFG.sky[1]) }, uLow: { value: C(CFG.sky[2]) },
    uGlowDir: { value: V(gl.dir).normalize() }, uGlowCol: { value: C(gl.col) }, uGlowP: { value: new THREE.Vector2(...gl.p) },
    uFogC: { value: C(hz[0]) }, uFogP: { value: new THREE.Vector4(hz[1], hz[2] || 0, hz[3] || 0, hz[4] || 0) },
    uOcc: { value: CFG.occ || 2 }, uRim: { value: C(rim[0]).multiplyScalar(rim[1]) }, uT: { value: 0 },
    uMir: { value: null }, uMirM: { value: new THREE.Matrix4() }, uMirK: { value: 0 }, uFlash: { value: new THREE.Color(0, 0, 0) },
  };

  /* ---------------------------------------------------------------- sky */
  const mo = CFG.moon, au = CFG.aurora, cl = CFG.clouds, ne = CFG.nebula;
  const skyU = { ...U,
    uCl: { value: new THREE.Vector2(cl ? cl[0] : 0, cl ? cl[3] : 1) }, uClA: { value: C(cl ? cl[1] : "#000") }, uClB: { value: C(cl ? cl[2] : "#000") },
    uAuA: { value: C(au ? au[0] : "#000") }, uAuB: { value: C(au ? au[1] : "#000") }, uAuK: { value: au ? au[2] : 0 },
    uNe: { value: ne ? ne[0] : 0 }, uNeA: { value: C(ne ? ne[1] : "#000") }, uNeB: { value: C(ne ? ne[2] : "#000") } };
  const skyFS = (plain) => /* glsl */`
    ${SKY_GLSL} ${NOISE_GLSL}
    varying vec3 vP; uniform vec2 uCl; uniform vec3 uClA, uClB, uAuA, uAuB, uNeA, uNeB; uniform float uAuK, uNe, uT;
    void main() {
      vec3 d = normalize(vP); vec3 c = skyCol(d);
      ${plain ? "" : `
      #ifdef NEBULA
      { vec2 q = d.xy * 2.2 + d.z * 1.3; float n = fbm(q + fbm(q * 1.7) * 0.9); float m = fbm(q * 0.8 + 9.0);
        float band = exp(-pow((d.y * 0.9 - d.x * 0.35 - 0.16) * 2.4, 2.0));
        c += uNe * band * (uNeA * pow(n, 2.2) * 1.7 + uNeB * pow(m, 3.0) * 1.6); }
      #endif
      #ifdef AURORA
      if (d.y > 0.02) {
        float az = atan(d.x, -d.z);
        for (int i = 0; i < 3; i++) { float fi = float(i);
          float bend = sin(az * (1.5 + fi * 0.6) + fi * 2.3 + uT * 0.04) * 0.10 + (vn(vec2(az * 2.4 + uT * 0.05, fi * 7.0)) - 0.5) * 0.16;
          float e = d.y - (0.20 + fi * 0.13 + bend), tall = 0.16 + 0.22 * vn(vec2(az * 3.0 - uT * 0.03, fi * 5.0 + 2.0));
          float ray = vn(vec2(az * 46.0 + bend * 30.0 + uT * 0.22, fi * 3.0)) * 0.6 + vn(vec2(az * 17.0 - uT * 0.15, fi * 9.0)) * 0.4;
          float b = smoothstep(-0.02, 0.035, e) * exp(-max(e, 0.0) / tall * 2.4) * (0.25 + 1.1 * ray * ray) * smoothstep(0.15, 0.7, vn(vec2(az * 1.3 + uT * 0.02, fi * 4.0 + 1.0)));
          c += uAuK * b * (1.0 - 0.22 * fi) * mix(uAuA, uAuB, clamp(e / tall * 0.9, 0.0, 1.0)); }
      }
      #endif
      #ifdef CLOUDS
      if (d.y > 0.0) {
        vec2 q = d.xz / (d.y + 0.16) * uCl.y; float n = fbm(q + vec2(uT * 0.006, 0.0));
        float a = smoothstep(1.0 - uCl.x - 0.32, 1.0 - uCl.x + 0.18, n) * smoothstep(0.0, 0.1, d.y);
        float s = fbm(q * 1.0 + uGlowDir.xz * 0.22); float lit = clamp(0.5 + (n - s) * 3.2, 0.0, 1.0);
        c = mix(c, mix(uClB, uClA, lit) + uGlowCol * uGlowP.y * pow(max(dot(d, uGlowDir), 0.0), 7.0) * (1.0 - a * 0.55), a * 0.9);
      }
      #endif
      `}
      gl_FragColor = vec4(c, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      gl_FragColor.rgb += (h21(gl_FragCoord.xy) - 0.5) / 255.0;
    }`;
  const skyVS = "varying vec3 vP; void main(){ vP = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww; }";
  const skyDef = {}; if (cl) skyDef.CLOUDS = 1; if (au) skyDef.AURORA = 1; if (ne) skyDef.NEBULA = 1;
  const skyGeo = new THREE.SphereGeometry(10, 32, 20);
  const skyMat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, defines: skyDef, uniforms: skyU, vertexShader: skyVS, fragmentShader: skyFS(false) });
  const sky = new THREE.Mesh(skyGeo, skyMat); sky.frustumCulled = false; sky.renderOrder = -10;
  scene.add(sky);

  const FAR = 1500;
  if (CFG.stars) {
    const n = mob ? CFG.stars / 2 | 0 : CFG.stars, sp = [], sd = [];
    for (let i = 0; i < n; i++) {
      const a = rand() * TAU, h = CFG.starsAll ? rnd(-0.7, 1) : rnd(0.06, 1), ch = Math.sqrt(1 - h * h), m = Math.pow(rand(), 5);
      sp.push(Math.cos(a) * ch * FAR, h * FAR, Math.sin(a) * ch * FAR); sd.push(m, rand() * TAU, rand());
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(sp, 3)); g.setAttribute("sd", new THREE.Float32BufferAttribute(sd, 3));
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT: U.uT, uPx: { value: 1 } },
      vertexShader: "attribute vec3 sd; uniform float uT, uPx; varying vec4 vC; void main(){ float tw = 0.75 + 0.25 * sin(uT * (0.6 + sd.z * 2.0) + sd.y); vC = vec4(mix(vec3(0.72,0.82,1.0), vec3(1.0,0.86,0.68), sd.z * sd.z), (0.25 + 1.6 * sd.x) * tw); gl_PointSize = (1.4 + 3.4 * sd.x) * uPx; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww; }",
      fragmentShader: "varying vec4 vC; void main(){ float r = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(vC.rgb * vC.a * smoothstep(1.0, 0.1, r) * 1.6, 1.0); }" });
    const pts = new THREE.Points(g, m); pts.frustumCulled = false; pts.renderOrder = -9; scene.add(pts);
    updates.px = m.uniforms.uPx;
  }
  if (mo) {                               // the moon: drawn once on a small canvas, with seas and craters
    const S = 256, c = doc.createElement("canvas"); c.width = c.height = S;
    const g = c.getContext("2d"), r = S * 0.46;
    g.beginPath(); g.arc(S / 2, S / 2, r, 0, TAU); g.clip();
    const b = g.createRadialGradient(S * 0.42, S * 0.4, r * 0.1, S / 2, S / 2, r); b.addColorStop(0, "#fff"); b.addColorStop(0.75, "#e9e9ec"); b.addColorStop(1, "#b9bcc8");
    g.fillStyle = b; g.fillRect(0, 0, S, S);
    for (let i = 0; i < 60; i++) {
      const a = rand() * TAU, q = Math.sqrt(rand()) * r * 0.95, x = S / 2 + Math.cos(a) * q, y = S / 2 + Math.sin(a) * q, big = i < 9, s = big ? rnd(18, 42) : rnd(2, 8);
      const e = g.createRadialGradient(x, y, 0, x, y, s); e.addColorStop(0, "rgba(120,124,146," + (big ? 0.3 : 0.38) + ")"); e.addColorStop(0.75, "rgba(120,124,146," + (big ? 0.18 : 0.26) + ")"); e.addColorStop(1, "rgba(120,124,146,0)");
      g.fillStyle = e; g.fillRect(x - s, y - s, s * 2, s * 2);
    }
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
    const disc = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, color: C(mo.col || "#fff").multiplyScalar(mo.i || 1.25), fog: false, depthWrite: false, transparent: true }));
    disc.scale.setScalar(mo.size * FAR / 400); disc.renderOrder = -8; scene.add(disc);
    const dir = V(mo.dir).normalize().multiplyScalar(FAR * 0.9);
    updates.push(() => disc.position.copy(camera.position).add(dir));
  }

  /* -------------------------------------------------- reflections (once, small) */
  function buildEnv(cards) {
    const s = new THREE.Scene();
    s.add(new THREE.Mesh(new THREE.SphereGeometry(10, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: skyU, vertexShader: "varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", fragmentShader: skyFS(true) })));
    for (const [dir, w, h, col, i] of cards || []) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: C(col).multiplyScalar(i), side: THREE.DoubleSide }));
      m.position.copy(V(dir).normalize().multiplyScalar(5)); m.lookAt(0, 0, 0); s.add(m);
    }
    const p = new THREE.PMREMGenerator(renderer), rt = p.fromScene(s, 0.015); p.dispose();
    scene.environment = rt.texture; scene.environmentIntensity = CFG.env || 1;
  }

  /* ------------------------------------------------------------ materials */
  const V_HEAD = "varying vec3 vWp;", V_WP = "#include <project_vertex>\n vec4 wq = vec4(transformed, 1.0);\n#ifdef USE_INSTANCING\n wq = instanceMatrix * wq;\n#endif\n vWp = (modelMatrix * wq).xyz;";
  function patch(m, kind, o = {}) {
    m.customProgramCacheKey = () => "w2" + kind + (o.mirror ? "m" : "");
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, U, o.uniforms || {});
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\n" + V_HEAD + (kind === "std" || kind === "glass" ? "\nattribute vec4 color; attribute vec4 _light; varying vec4 vAl, vLi;" : ""))
        .replace("#include <project_vertex>", V_WP + (kind === "std" || kind === "glass" ? `
          vAl = vec4(pow(color.rgb, vec3(2.2)), color.a); vLi = vec4(_light.rgb * _light.rgb * 8.0, _light.a);
          #ifdef USE_INSTANCING_COLOR
          vLi.rgb *= instanceColor;
          #endif` : ""));
      let f = s.fragmentShader.replace("#include <common>", "#include <common>\n" + SKY_GLSL + FOG_GLSL + "\nuniform float uOcc, uT; uniform vec3 uRim, uFlash;" +
        (kind === "std" || kind === "glass" ? "\nvarying vec4 vAl, vLi;" : "\nuniform sampler2D uMir; uniform mat4 uMirM; uniform float uMirK, uGain, uGloss;"));
      if (kind === "std" || kind === "glass") f = f
        .replace("#include <color_fragment>", "diffuseColor.rgb *= vAl.rgb;")
        .replace("#include <roughnessmap_fragment>", "float roughnessFactor = clamp(vAl.a, 0.05, 1.0);")
        .replace("#include <metalnessmap_fragment>", "float metalnessFactor = vLi.a;")
        .replace("#include <aomap_fragment>", `
          float lum = dot(vLi.rgb, vec3(0.3, 0.5, 0.2)), occ = clamp(lum * uOcc + 0.06, 0.0, 1.0);
          reflectedLight.indirectDiffuse = diffuseColor.rgb * (1.0 - metalnessFactor * 0.75) * (vLi.rgb + uFlash);
          reflectedLight.indirectSpecular *= occ;
          float fr = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 3.0);
          totalEmissiveRadiance += uRim * fr * (0.25 + occ) * (0.35 + diffuseColor.rgb) * smoothstep(-0.5, 0.6, normal.y);`)
        .replace("#include <opaque_fragment>", (kind === "glass" ? "diffuseColor.a = clamp(diffuseColor.a + fr * 0.6 + dot(reflectedLight.indirectSpecular, vec3(0.5)), 0.0, 1.0);\n" : "") + "#include <opaque_fragment>\n gl_FragColor.rgb = haze(gl_FragColor.rgb, 1.0);");
      else f = f                              // baked picture: the texture already is the lit surface
        .replace("#include <map_fragment>", "vec4 tx = texture2D(map, vMapUv); vec3 lit = tx.rgb * uGain; diffuseColor.rgb = lit * 0.5;")
        .replace("#include <aomap_fragment>", `
          float lum = dot(lit, vec3(0.3, 0.5, 0.2)), occ = clamp(lum * uOcc * 1.5 + 0.04, 0.0, 1.0);
          reflectedLight.indirectDiffuse = lit + diffuseColor.rgb * uFlash;
          reflectedLight.indirectSpecular *= occ * uGloss;
          ${o.mirror ? `vec4 mq = uMirM * vec4(vWp, 1.0); vec2 mu = mq.xy / mq.w; float dv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
          mu += (tx.rg - 0.35) * 0.012; float blur = 1.5 + 2.5 * (1.0 - uGloss);
          vec3 mr = textureLod(uMir, mu, blur).rgb * 0.6 + textureLod(uMir, mu + vec2(0.0, 0.012), blur + 1.0).rgb * 0.4;
          float mf = mix(0.1, 1.0, pow(1.0 - dv, 3.0)) * uMirK * uGloss;
          reflectedLight.indirectDiffuse *= 1.0 - 0.35 * mf; reflectedLight.indirectSpecular = reflectedLight.indirectSpecular * (1.0 - step(0.01, uMirK)) + mr * mf;` : ""}`)
        .replace("#include <opaque_fragment>", "#include <opaque_fragment>\n gl_FragColor.rgb = haze(gl_FragColor.rgb, 1.0);");
      s.fragmentShader = f;
    };
    return m;
  }
  const stdMat = patch(new THREE.MeshStandardMaterial({ roughness: 1, metalness: 1, dithering: true }), "std");
  const glassMat = (op) => patch(new THREE.MeshStandardMaterial({ roughness: 0.1, metalness: 0, transparent: true, opacity: op, depthWrite: false }), "glass");
  const flick = [];
  function glowMat(name, col, k, map) {      // shines by itself; the vertex colour varies it (panes, bulbs)
    const uK = { value: k };
    const m = new THREE.ShaderMaterial({ uniforms: { ...U, uC: { value: col }, uK, map: { value: map || null } }, defines: map ? { MAP: 1 } : {},
      side: THREE.DoubleSide,
      vertexShader: `attribute vec4 color; varying vec4 vCo; varying vec3 vWp; varying vec2 vU2; void main(){ vCo = color; vU2 = uv; vec4 q = vec4(position, 1.0);
#ifdef USE_INSTANCING
q = instanceMatrix * q;
#endif
vec4 w = modelMatrix * q; vWp = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `${SKY_GLSL}${FOG_GLSL} uniform vec3 uC; uniform float uK; varying vec4 vCo; varying vec2 vU2; uniform sampler2D map;
        void main(){ vec3 c = uC * uK * pow(vCo.rgb, vec3(2.2));
        #ifdef MAP
        c *= texture2D(map, vU2).rgb;
        #endif
        gl_FragColor = vec4(haze(c, 0.55), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }` });
    if (/^(glow_|win_)/.test(name)) flick.push({ uK, base: k, ph: rand() * TAU, name });
    return m;
  }
  const beamMat = (col, k, holo) => new THREE.ShaderMaterial({ uniforms: { ...U, uC: { value: col }, uK: { value: k } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    vertexShader: "attribute vec4 color; varying float vA; varying vec3 vN, vV, vWp; void main(){ vA = color.r; vec4 w = modelMatrix * vec4(position,1.0); vWp = w.xyz; vec4 mv = viewMatrix * w; vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",
    defines: holo ? { HOLO: 1 } : {}, fragmentShader: NOISE_GLSL + "uniform vec3 uC; uniform float uK, uT; varying float vA; varying vec3 vN, vV, vWp; void main(){ float f = abs(dot(normalize(vN), normalize(vV)));\n#ifdef HOLO\nf = (0.16 + pow(1.0 - f, 1.7)) * (0.8 + 0.2 * sin(vWp.y * 130.0 - uT * 5.0));\n#else\nf = pow(f, 1.8);\n#endif\n float n = 0.7 + 0.6 * vn(vWp.xz * 0.9 + vec2(uT * 0.12, vWp.y * 0.8)); gl_FragColor = vec4(uC * uK * f * vA * vA * n, 1.0); }" });

  /* ------------------------------------------ halos and haze: one draw each */
  function billboards(list, vs, fs, additive, uniforms) {
    const q = new THREE.PlaneGeometry(2, 2), g = new THREE.InstancedBufferGeometry();
    g.index = q.index; g.setAttribute("position", q.attributes.position);
    const pack = (k, n) => { const a = new Float32Array(list.length * n); list.forEach((e, i) => a.set(e[k], i * n)); g.setAttribute(k, new THREE.InstancedBufferAttribute(a, n)); };
    pack("iP", 3); pack("iS", 2); pack("iC", 4); pack("iX", 2); g.instanceCount = list.length;
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending, uniforms: { ...U, ...uniforms }, vertexShader: vs, fragmentShader: fs });
    const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.renderOrder = additive ? 6 : 5; scene.add(o); return o;
  }
  const BB_HEAD = "attribute vec3 iP; attribute vec2 iS, iX; attribute vec4 iC; uniform float uT; varying vec2 vQ; varying vec4 vC; varying float vH;";
  function addHalos(list) {                 // [x, y, z, size, r, g, b, strength, kind]  kind: 0 steady, 1 lamp, 2 beacon, 3 fire
    if (!list.length) return;
    const L = list.map((h) => ({ iP: h.slice(0, 3), iS: [h[3], h[3]], iC: [h[4], h[5], h[6], h[7]], iX: [rand() * TAU, h[8] || 0] }));
    billboards(L, BB_HEAD + `void main(){ vQ = position.xy; float k = 1.0, t = uT, p = iX.x; vH = iX.y > 2.5 && iS.x > 4.0 ? position.y * iS.y : 9.0;
        if (iX.y > 2.5) k = 0.74 + 0.2 * sin(t * 7.0 + p) * sin(t * 3.1 + p * 2.0) + 0.08 * sin(t * 17.0 + p); else if (iX.y > 1.5) k = sin(t * 3.0 + p) > 0.3 ? 1.0 : 0.08; else if (iX.y > 0.5) k = 0.86 + 0.14 * sin(t * 2.0 + p) * sin(t * 0.7 + p * 2.0);
        vec4 mv = viewMatrix * vec4(iP, 1.0); float d = -mv.z; vC = iC; vC.a *= k * smoothstep(0.3, 2.0 + iS.x * 0.3, d) * exp(-d * 0.006); mv.xy += position.xy * iS; mv.z += max(min(0.35, iS.x * 0.3), min(iS.x * 0.65, d * 0.028)); gl_Position = projectionMatrix * mv; }`,
      "varying vec2 vQ; varying vec4 vC; varying float vH; void main(){ float r = length(vQ); if (r > 1.0) discard; float a = (pow(1.0 - r, 3.0) * 0.55 + 0.45 * exp(-r * r * 26.0)) * smoothstep(-0.5, 0.5, vH); /* a big campfire glow fades out above the ground instead of being cut by it */ gl_FragColor = vec4(vC.rgb * vC.a * a, 1.0); }", true, {});
  }
  function puffTex() {                      // one soft tileable noise, made here
    const N = 128, d = new Uint8Array(N * N * 4), oct = [8, 16, 32].map((n) => ({ n, v: Array.from({ length: n * n }, rand) }));
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      let s = 0, a = 0.57;
      for (const { n, v } of oct) {
        const fx = x / N * n, fy = y / N * n, ix = fx | 0, iy = fy | 0; let tx = fx - ix, ty = fy - iy; tx = tx * tx * (3 - 2 * tx); ty = ty * ty * (3 - 2 * ty);
        const q = (i, j) => v[(j % n) * n + (i % n)];
        s += a * ((q(ix, iy) * (1 - tx) + q(ix + 1, iy) * tx) * (1 - ty) + (q(ix, iy + 1) * (1 - tx) + q(ix + 1, iy + 1) * tx) * ty); a *= 0.5;
      }
      const i = (y * N + x) * 4; d[i] = d[i + 1] = d[i + 2] = d[i + 3] = clamp(s * 255, 0, 255);
    }
    const t = new THREE.DataTexture(d, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
  }
  let hazeObj = null;
  function addHaze(list) {                  // [x, y, z, w, h, r, g, b, strength, drift, rise]  rise > 0: smoke that climbs and thins out
    if (!list.length) return;
    if (mob) list = list.filter((_, i) => i % 2 === 0);
    const L = list.map((h) => ({ iP: h.slice(0, 3), iS: [h[3], h[4]], iC: [h[5], h[6], h[7], h[8]], iX: [rand(), h[10] > 0 ? h[10] : -(h[9] || 1)] }));
    hazeObj = billboards(L, BB_HEAD + `varying float vR; void main(){ vQ = position.xy; vR = iX.x; vC = iC; vec3 p = iP; vec2 s = iS;
        if (iX.y > 0.0) { float u = fract(uT * 0.045 + iX.x); p.y += u * iX.y; p.x += sin(uT * 0.2 + iX.x * 9.0) * 0.12 * iX.y * u + u * iX.y * 0.18; s *= 0.35 + 0.9 * u; vC.a *= smoothstep(0.0, 0.16, u) * (1.0 - u) * 1.3; }
        else p.x += sin(uT * 0.06 + iX.x * 20.0) * -iX.y;
        vec4 mv = viewMatrix * vec4(p, 1.0); vC.a *= smoothstep(0.4, 1.0 + min(iS.x, 8.0) * 0.5, -mv.z); mv.xy += position.xy * s; gl_Position = projectionMatrix * mv; }`,
      "uniform sampler2D uN; uniform float uT; varying vec2 vQ; varying vec4 vC; varying float vR; void main(){ float r = length(vQ); if (r > 1.0) discard; vec2 q = vQ * 0.42 + vR * 7.0; float n = texture2D(uN, q + vec2(uT * 0.008, -uT * 0.011)).r * 0.65 + texture2D(uN, q * 2.1 - vec2(uT * 0.013, uT * 0.009)).r * 0.35; float a = smoothstep(1.0, 0.0, r) * smoothstep(0.22, 0.75, n + (1.0 - r) * 0.28); gl_FragColor = vec4(vC.rgb, a * vC.a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}",
      false, { uN: { value: puffTex() } });
  }

  /* ----------------------------------------- particles, moved by the GPU */
  const pxU = { value: 1 };
  function particles(kind, c) {             // kind: snow (falls), ember (rises), mote (drifts), firefly (drifts and blinks)
    const n = mob ? c.n * 0.45 | 0 : c.n, g = new THREE.BufferGeometry(), a = new Float32Array(n * 3), b = new Float32Array(n * 3);
    for (let i = 0; i < n * 3; i++) { a[i] = rand(); b[i] = rand(); }
    g.setAttribute("position", new THREE.BufferAttribute(a, 3)); g.setAttribute("sd", new THREE.BufferAttribute(b, 3));
    const at = c.at || [0, 0, 0], K = { snow: 0, ember: 1, mote: 2, firefly: 3 }[kind];
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: kind === "snow" ? THREE.NormalBlending : THREE.AdditiveBlending, defines: { K },
      uniforms: { uT: U.uT, uPx: pxU, uA: { value: V(c.area) }, uO: { value: V([at[0] - c.area[0] / 2, at[1], at[2] - c.area[2] / 2]) }, uS: { value: c.size || 0.05 }, uV: { value: c.fall || c.rise || 0.3 }, uC: { value: C(c.col || "#fff").multiplyScalar(c.i || 1) } },
      vertexShader: `attribute vec3 sd; uniform float uT, uPx, uS, uV; uniform vec3 uA, uO; varying float vA; void main(){ vec3 p = position; float v = 0.6 + 0.8 * sd.x;
        #if K == 0
        p.y = 1.0 - fract(p.y + uT * uV * v / uA.y); p.x += (sin(uT * 0.5 * v + sd.y * 6.28) * 0.8 + uT * 0.35) / uA.x; p.z += cos(uT * 0.35 * v + sd.z * 6.28) * 0.8 / uA.z; p.xz = fract(p.xz); vA = 0.9;
        #elif K == 1
        p.y = fract(p.y + uT * uV * v / uA.y); p.x += sin(uT * 0.8 * v + sd.y * 6.28) * 0.5 / uA.x; vA = (1.0 - p.y) * (0.6 + 0.4 * sin(uT * 9.0 * v + sd.z * 40.0));
        #else
        p += vec3(sin(uT * 0.21 * v + sd.y * 6.28), sin(uT * 0.33 * v + sd.z * 6.28), cos(uT * 0.17 * v + sd.x * 6.28)) * uV / uA; vA = K == 3 ? pow(max(0.0, sin(uT * 1.1 * v + sd.y * 30.0)), 3.0) : 0.45 + 0.4 * sin(uT * 0.9 * v + sd.y * 20.0);
        #endif
        vec4 mv = viewMatrix * vec4(uO + p * uA, 1.0); float s = uS * (0.6 + 0.9 * sd.z) * uPx / max(0.2, -mv.z); vA *= min(1.0, s * s * 0.6) * smoothstep(0.2, 1.4, -mv.z); gl_PointSize = clamp(s, 1.0, 46.0); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform vec3 uC; varying float vA; void main(){ float r = length(gl_PointCoord - 0.5) * 2.0; float a = ${kind === "snow" ? "smoothstep(1.0, 0.25, r)" : "pow(max(0.0, 1.0 - r), 2.0)"} * vA; gl_FragColor = ${kind === "snow" ? "vec4(uC, a)" : "vec4(uC * a, 1.0)"};\n${kind === "snow" ? "#include <tonemapping_fragment>\n#include <colorspace_fragment>" : ""}\n}` });
    const o = new THREE.Points(g, m); o.frustumCulled = false; o.renderOrder = 7; scene.add(o);
  }
  function addFireworks(list) {             // [x, y, z, radius, period, phase, r, g, b]: a rocket climbs, bursts, sinks and fades
    const N = mob ? 60 : 130, p = [], c = [], e = [], f = [], h = [];
    list.forEach((w) => {
      for (let i = 0; i < N; i++) {
        const z = rnd(-1, 1), a = rand() * TAU, q = Math.sqrt(1 - z * z), s = i ? rnd(0.72, 1.05) : 0, r = rand();
        for (let j = 0; j < (i ? 4 : 1); j++) {        // every spark drags a short tail; the first point is the flash
          p.push(w[0], w[1], w[2]); c.push(w[6], w[7], w[8]); e.push(Math.cos(a) * q * s, z * s, Math.sin(a) * q * s); f.push(w[3], w[4], w[5], i ? r : -1); h.push(j);
        }
      }
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("c", new THREE.Float32BufferAttribute(c, 3)); g.setAttribute("e", new THREE.Float32BufferAttribute(e, 3)); g.setAttribute("f", new THREE.Float32BufferAttribute(f, 4)); g.setAttribute("h", new THREE.Float32BufferAttribute(h, 1));
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT: U.uT, uPx: pxU },
      vertexShader: `attribute vec3 c, e; attribute vec4 f; attribute float h; uniform float uT, uPx; varying vec4 vC; void main(){
        float T = f.y, u = fract(uT / T + f.z) * T; vec3 p = position; float a, s = 1.0; vec3 col = c;
        if (u < 1.3) { float k = max(0.0, u - h * 0.03 - max(f.w, 0.0) * 0.16) / 1.3; p.y -= f.x * 3.0 * (1.0 - k) * (1.0 - k); p.x += sin(k * 9.0) * 0.05 * f.x; a = (1.0 - max(f.w, 0.0)) * 0.35 * step(f.w, 0.3) * step(-0.5, f.w); col = vec3(1.0, 0.72, 0.4); s = 0.55; }
        else { float k = max(0.0, u - 1.3 - h * 0.075 * (1.0 + u * 0.3)); p += e * f.x * (1.0 - exp(-k * 2.1)); p.y -= 0.14 * f.x * k * k; a = max(0.0, 1.0 - k / 2.9) * (1.0 - h * 0.24); a *= a * (0.75 + 0.5 * sin(uT * 22.0 + f.w * 60.0) * step(1.2, k)); col = mix(vec3(1.8, 1.7, 1.5), c, smoothstep(0.0, 0.45, k)); s = 1.0 - h * 0.17;
          if (f.w < 0.0) { a = exp(-k * 4.5) * 0.5 + exp(-k * 0.9) * 0.1; s = 34.0; col = c; } }
        vC = vec4(col, a); vec4 mv = viewMatrix * vec4(p, 1.0); gl_PointSize = clamp(s * f.x * 0.05 * uPx / max(1.0, -mv.z), 1.6, 420.0); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: "varying vec4 vC; void main(){ float r = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(vC.rgb * vC.a * pow(max(0.0, 1.0 - r), 1.5) * 3.0, 1.0); }" });
    const o = new THREE.Points(g, m); o.frustumCulled = false; o.renderOrder = 4; scene.add(o);
  }
  function addSparks(list) {                // [x, y, z, floorY, n]: welding bursts, each spark cools from white to orange and dances on the bench
    list.forEach((s) => {
      const n = mob ? s[4] / 2 | 0 : s[4], g = new THREE.BufferGeometry(), arr = new Float32Array(n * 3), col = new Float32Array(n * 3), seed = [];
      g.setAttribute("position", new THREE.BufferAttribute(arr, 3)); g.setAttribute("color", new THREE.BufferAttribute(col, 3));
      const pts = new THREE.Points(g, new THREE.PointsMaterial({ size: 3, sizeAttenuation: false, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
      pts.frustumCulled = false; scene.add(pts);
      const base = V(s), floor = s[3];
      for (let i = 0; i < n; i++) { const a = rand() * TAU, sp = rnd(0.3, 1.7); seed.push({ vx: Math.cos(a) * sp, vz: Math.sin(a) * sp, vy: rnd(0.4, 2.4), life: rnd(0.35, 0.95), ph: rand() }); }
      const on = (tt) => (tt % 2.9) < 1.9 && Math.sin(tt * 9) > -0.6;
      const fl = new THREE.PointLight(0xbfd8ff, 0, 9, 1.8); fl.position.copy(base).add(new THREE.Vector3(0, 0.2, 0)); scene.add(fl);
      updates.push((t) => {
        for (let i = 0; i < n; i++) {
          const e = seed[i], age = (t / e.life + e.ph) % 1, q = age * e.life;
          let y = base.y + e.vy * q - 4.9 * q * q, f = 1; if (y < floor) { y = floor; f = 0.6; }
          arr[i * 3] = base.x + e.vx * q * f; arr[i * 3 + 1] = y; arr[i * 3 + 2] = base.z + e.vz * q * f;
          const k = on(t - q) ? Math.pow(1 - age, 1.5) * 3 : 0; col[i * 3] = k; col[i * 3 + 1] = k * (0.9 - 0.55 * age); col[i * 3 + 2] = k * 0.7 * (1 - age) * (1 - age);
        }
        g.attributes.position.needsUpdate = true; g.attributes.color.needsUpdate = true;
        fl.intensity += ((on(t) ? 1.7 + 0.7 * Math.sin(t * 9) * Math.sin(t * 6.1) : 0) - fl.intensity) * 0.12;
      });
    });
  }
  function addBats(b) {
    const mat = new THREE.MeshBasicMaterial({ color: 0x07050b, side: THREE.DoubleSide }), sh = new THREE.Shape();
    sh.moveTo(0, 0); sh.quadraticCurveTo(0.35, 0.25, 0.9, 0.12); sh.lineTo(0.72, -0.02); sh.lineTo(0.6, 0.06); sh.lineTo(0.48, -0.06); sh.lineTo(0.34, 0.02); sh.lineTo(0.2, -0.08); sh.closePath();
    const n = mob ? b.n / 2 | 0 : b.n, wing = new THREE.InstancedMesh(new THREE.ShapeGeometry(sh).rotateX(-Math.PI / 2), mat, n * 2), body = new THREE.InstancedMesh(new THREE.SphereGeometry(0.12, 8, 6).scale(1, 0.8, 1.6), mat, n);
    wing.frustumCulled = body.frustumCulled = false; scene.add(wing, body);
    const list = Array.from({ length: n }, () => ({ s: rnd(0.9, 1.8) * (b.s || 1), r: rnd(...b.r), y: rnd(...b.y), sp: rnd(0.2, 0.5) * (rand() < 0.5 ? -1 : 1), ph: rand() * TAU, fl: rnd(9, 14) }));
    const M = new THREE.Matrix4(), W = new THREE.Matrix4(), R = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), p = new THREE.Vector3(), s = new THREE.Vector3(), MX = new THREE.Matrix4().makeScale(-1, 1, 1);
    updates.push((t) => {
      list.forEach((e, i) => {
        const a = t * e.sp + e.ph;
        p.set(b.center[0] + Math.cos(a) * e.r, e.y + Math.sin(t * 0.7 + e.ph) * 1.5, b.center[2] + Math.sin(a) * e.r * 0.6);
        M.compose(p, q.setFromAxisAngle(up, -a + (e.sp > 0 ? Math.PI : 0)), s.setScalar(e.s)); body.setMatrixAt(i, M);
        const f = Math.sin(t * e.fl + e.ph) * 0.9;
        wing.setMatrixAt(i * 2, W.multiplyMatrices(M, R.makeRotationZ(f))); wing.setMatrixAt(i * 2 + 1, W.multiplyMatrices(M, R.makeRotationZ(-f)).multiply(MX));
      });
      wing.instanceMatrix.needsUpdate = body.instanceMatrix.needsUpdate = true;
    });
  }
  function addEyes(list) {                  // [x, y, z, size]: pairs of red eyes that blink and vanish
    const L = [];
    list.forEach((e) => { const ph = rand() * 40, per = rnd(6, 13); for (const dx of [-1, 1]) L.push({ iP: e.slice(0, 3), iS: [e[3], dx * e[3] * 1.5], iC: [1, 0.12, 0.08, 2.2], iX: [ph, per] }); });
    billboards(L, BB_HEAD + `void main(){ vQ = position.xy; float u = fract((uT + iX.x) / iX.y); float a = u < 0.08 ? u / 0.08 : u < 0.6 ? 1.0 : u < 0.66 ? 1.0 - (u - 0.6) / 0.06 : 0.0; if (abs(u - 0.3) < 0.012) a = 0.0;
        vC = iC; vC.a *= a; vec4 mv = viewMatrix * vec4(iP, 1.0); mv.x += iS.y; mv.xy += position.xy * iS.x; gl_Position = projectionMatrix * mv; }`,
      "varying vec2 vQ; varying vec4 vC; varying float vH; void main(){ vec2 q = vQ; q.y *= 1.5; float r = length(q); if (r > 1.0) discard; gl_FragColor = vec4(vC.rgb * vC.a * (pow(1.0 - r, 2.5) * 0.7 + exp(-r * r * 30.0)), 1.0); }", true, {});
  }

  /* ------------------------------------------------------------ the model */
  const spins = [], bobs = [], pulses = [], swings = [], ghosts = [], followers = [], camKeys = [], floors = [];
  let ready = false, tris = 0, fps = null, torch = null;

  new GLTFLoader().register(unpacker).load("assets/scenes/" + PAGE + ".glb", (gltf) => {
    const m = gltf.scene, X = m.userData || {}, mats = {};
    buildEnv(X.env);
    m.traverse((o) => {
      const nm = o.name || "";
      let q;
      if ((q = /^spin_([xyz])_(-?[\d.p]+)_/.exec(nm))) spins.push({ o, axis: q[1], rpm: parseFloat(q[2].replace("p", ".")), r0: o.rotation[axisMap[q[1]]] });
      if (/^bob_/.test(nm)) bobs.push({ o, y: o.position.y, rz: o.rotation.z, ph: rand() * TAU, k: (o.userData && o.userData.amp) || 0.3 });
      if ((q = /^swing_([xyz])_(-?[\d.p]+)_([\d.p]+)_/.exec(nm))) swings.push({ o, ax: axisMap[q[1]], a: parseFloat(q[2].replace("p", ".")) * Math.PI / 180, per: parseFloat(q[3].replace("p", ".")), r0: o.rotation[axisMap[q[1]]], ph: rand() * TAU });
      if ((q = /^path_([\d.]+)_([a-z0-9]+)/.exec(nm)) && X.paths && X.paths[q[2]]) followers.push({ o, per: parseFloat(q[1]), path: makePath(X.paths[q[2]]) });
      if ((q = /^pulse_(\d+)_(\d+)_/.exec(nm))) {
        const pm = [];
        o.traverse((c) => { if (c.isMesh) { c.material = new THREE.MeshBasicMaterial({ color: c.material.color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }); c.userData.own = 1; pm.push(c.material); } });
        pulses.push({ o, per: parseFloat(q[1]) || 3, ph: parseFloat(q[2]) / 100, mats: pm });
      }
      if (/^ghost/.test(nm)) ghosts.push({ o, y: o.position.y, ph: rand() * TAU });
      if (!o.isMesh || o.userData.own) return;
      const src = o.material, name = src.name || "", g = o.geometry;
      tris += (g.index ? g.index.count : g.attributes.position.count) / 3 * (o.isInstancedMesh ? o.count : 1);
      if (!mats[name]) {
        if (/^b_std/.test(name)) mats[name] = stdMat;
        else if (/^b_glass/.test(name)) mats[name] = glassMat(src.opacity);
        else if (/^b_tex/.test(name)) {
          const ud = src.userData || {}, map = src.map; map.anisotropy = mob ? 2 : 8;
          const mir = !!(ud.mirror && CFG.mirror && !mob);
          mats[name] = patch(new THREE.MeshStandardMaterial({ map, roughness: src.roughness, metalness: 0, dithering: true }), "tex", { mirror: mir, uniforms: { uGain: { value: ud.gain || 1 }, uGloss: { value: ud.gloss === undefined ? 1 : ud.gloss } } });
          if (mir) mats[name].userData.mirror = true;
        } else if (/^beam_/.test(name)) mats[name] = beamMat(src.color, (src.userData || {}).k || 1, /^beam_holo/.test(name));
        else mats[name] = glowMat(name, src.color, (src.userData || {}).k || 1, src.map);
      }
      o.material = mats[name];
      if (o.material.userData.mirror) floors.push(o);
      if (/^beam_/.test(name)) o.renderOrder = 4;
      if (/^b_glass/.test(name)) o.renderOrder = 3;
    });
    scene.add(m);
    fps = m.getObjectByName("fps_hand") || null;
    if (fps) { scene.add(fps); fps.traverse((o) => { o.frustumCulled = false; }); }
    if (CFG.torch) { torch = new THREE.SpotLight(CFG.torch.col, CFG.torch.i, 40, CFG.torch.deg * Math.PI / 180, 0.75, 1.25); scene.add(torch, torch.target); }
    scene.updateMatrixWorld(true);
    const info = X.cams || [];
    for (let i = 0; i < 14; i++) {
      const a = m.getObjectByName("cam_" + i), b = m.getObjectByName("cam_" + i + "_look");
      if (a && b) camKeys.push({ p: a.getWorldPosition(new THREE.Vector3()), l: b.getWorldPosition(new THREE.Vector3()), ...(info[i] || {}), fp: info[i] && info[i].focus ? V(info[i].focus) : null });
    }
    if (camKeys.length < 2) camKeys.push({ p: new THREE.Vector3(0, 4, 24), l: new THREE.Vector3(0, 2, 0) }, { p: new THREE.Vector3(0, 8, 14), l: new THREE.Vector3(0, 2, 0) });
    addHalos(X.halos || []); addHaze(X.haze || []);
    for (const k of ["snow", "ember", "mote", "firefly"]) { const c = CFG[k]; if (c) for (const e of Array.isArray(c) ? c : [c]) particles(k, e); }
    if (X.fireworks) addFireworks(X.fireworks);
    if (X.sparks) addSparks(X.sparks);
    if (X.eyes) addEyes(X.eyes);
    if (X.atmo) {                         // thin shining air around a planet
      const at = X.atmo, am = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { ...U, uC: { value: C(at[4]) }, uO: { value: V(at) }, uR: { value: at[3] } }, side: THREE.BackSide,
        vertexShader: "varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
        fragmentShader: "uniform vec3 uC, uO, uGlowDir; uniform float uR; varying vec3 vW; void main(){ vec3 d = normalize(vW - cameraPosition), o = uO - cameraPosition; float b = length(o - d * dot(o, d)); float h = max(0.0, (b - uR) / (uR * 0.075)); float inn = max(0.0, (uR - b) / (uR * 0.05)); float a = b > uR ? exp(-h * 3.6) : exp(-inn * 2.2); vec3 n = normalize(cameraPosition + d * dot(o, d) - uO); float lit = 0.25 + 0.95 * smoothstep(-0.4, 0.8, dot(n, normalize(vec3(-0.8, 0.42, 0.42)))); gl_FragColor = vec4(mix(uC, vec3(1.0), 0.35 * a * a) * a * lit * 0.95, 1.0); }" });
      const am2 = new THREE.Mesh(new THREE.SphereGeometry(at[3] * 1.09, 72, 48), am); am2.position.copy(V(at)); am2.renderOrder = 2; scene.add(am2);
    }
    if (CFG.bats) addBats(CFG.bats);
    canvas.style.opacity = 0; doc.body.prepend(canvas); resize();
    const show = () => {                 // first picture drawn, then the page switches over and the scene fades in
      ready = true; loop(performance.now());
      requestAnimationFrame(() => requestAnimationFrame(() => {
        root.classList.add("has-s3d");
        if (moving()) canvas.style.transition = "opacity .6s ease";
        canvas.style.opacity = "";
        dispatchEvent(new Event("torscene:ready"));
      }));
    };
    if (renderer.compileAsync && renderer.extensions.has("KHR_parallel_shader_compile")) {         // shaders are built in the background, the page stays responsive meanwhile
      if (post) renderer.setRenderTarget(post.main);
      const c = renderer.compileAsync(scene, camera); renderer.setRenderTarget(null); c.then(show, show);
    } else show();
  }, undefined, (e) => { console.debug("scene3d:", e); });

  function makePath(pts) {                  // closed or open polyline as a smooth curve; [x, y, z] list, first = last means closed
    const v = pts.map(V), closed = v.length > 3 && v[0].distanceTo(v[v.length - 1]) < 0.01; if (closed) v.pop();
    const c = new THREE.CatmullRomCurve3(v, closed, "centripetal"); c.arcLengthDivisions = 400; return { c, closed };
  }

  /* -------------------------------------------------------- camera by scroll */
  const tmpP = new THREE.Vector3(), tmpL = new THREE.Vector3(), off = new THREE.Vector3(), tmpF = new THREE.Vector3(), rt3 = new THREE.Vector3(), up3 = new THREE.Vector3(0, 1, 0);
  let progress = 0, shown = 0, ptx = 0, pty = 0, cpx = 0, cpy = 0;
  function readScroll() {
    const max = Math.max(1, doc.documentElement.scrollHeight - innerHeight);
    progress = clamp(scrollY / max, 0, 1);
  }
  let fovK = 1, near = 1;
  function sampleCam(p) {
    const n = camKeys.length - 1, f = p * n, i = Math.min(n - 1, Math.floor(f)), t = f - i, s = t * t * (3 - 2 * t), a = camKeys[i], b = camKeys[i + 1];
    tmpP.lerpVectors(a.p, b.p, s); tmpL.lerpVectors(a.l, b.l, s);
    const fv = (a.fov || 44) * (1 - s) + (b.fov || 44) * s; near = tmpP.distanceTo(tmpL);
    const port = W / H < 1;
    if (port) {                              // upright screens: keep the main subject in the lower part, below the text
      tmpF.lerpVectors(a.fp || a.l, b.fp || b.l, s);
      const k = (a.back || 1.12) * (1 - s) + (b.back || 1.12) * s;
      tmpP.sub(tmpF).multiplyScalar(k).add(tmpF); tmpL.copy(tmpF);
    }
    const fov = port ? Math.min(66, fv * 1.34) : W / H < 1.5 ? fv * 1.08 : fv;
    if (Math.abs(camera.fov - fov) > 0.02) { camera.fov = fov; camera.updateProjectionMatrix(); }
    return port ? Math.atan(0.42 * Math.tan(fov * Math.PI / 360)) * (1 - 0.4 * p) : 0;
  }

  /* -------------------------------------------- picture: reflection, bloom */
  let W = 0, H = 0, last = 0, t = 0, raf = 0, dpr = 1, maxDpr = 1, post = null, mir = null;
  const Q = { mirror: !mob && !!CFG.mirror, bloom: !mob, slow: 0, ema: 16, warm: 0 };
  function rtt(w, h, o) { return new THREE.WebGLRenderTarget(Math.max(1, w), Math.max(1, h), { type: THREE.HalfFloatType, depthBuffer: false, ...o }); }
  const fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), fsQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), fsScene = new THREE.Scene(); fsQuad.frustumCulled = false; fsScene.add(fsQuad);
  const FSV = "varying vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";
  const fsm = (fs, u, tm) => new THREE.ShaderMaterial({ vertexShader: FSV, fragmentShader: fs, uniforms: u, depthTest: false, depthWrite: false, toneMapped: !!tm });
  const bl = CFG.bloom || [0.5, 1];
  const mDown = fsm("varying vec2 vU; uniform sampler2D s; uniform vec2 px; uniform float thr; void main(){ vec3 c = vec3(0.0); float w = 0.0; for (int i = 0; i < 4; i++) { vec2 o = vec2(i == 0 || i == 2 ? -1.0 : 1.0, i < 2 ? -1.0 : 1.0); vec3 q = min(texture2D(s, vU + o * px).rgb, vec3(24.0)); float l = max(q.r, max(q.g, q.b)); if (thr > 0.0) q *= max(0.0, l - thr) / max(l, 1e-4); float k = 1.0 / (1.0 + l * 0.35); c += q * k; w += k; } gl_FragColor = vec4(c / w, 1.0); }",
    { s: { value: null }, px: { value: new THREE.Vector2() }, thr: { value: 0 } });
  const mBlur = fsm("varying vec2 vU; uniform sampler2D s; uniform vec2 d; void main(){ vec3 c = texture2D(s, vU).rgb * 0.227; c += (texture2D(s, vU + d * 1.385).rgb + texture2D(s, vU - d * 1.385).rgb) * 0.316; c += (texture2D(s, vU + d * 3.231).rgb + texture2D(s, vU - d * 3.231).rgb) * 0.0703; gl_FragColor = vec4(c, 1.0); }", { s: { value: null }, d: { value: new THREE.Vector2() } });
  const gr = CFG.grade || [1, "#000"];
  const mOut = fsm(NOISE_GLSL + `varying vec2 vU; uniform sampler2D s, b1, b2, b3; uniform float k, sat, uT, asp; uniform vec3 lift; void main(){ vec3 c = texture2D(s, vU).rgb; c += (texture2D(b1, vU).rgb * 0.45 + texture2D(b2, vU).rgb * 0.7 + texture2D(b3, vU).rgb * 0.85) * k;
      vec2 q = (vU - 0.5) * vec2(min(asp, 1.7) / 1.5, 1.0); c *= 1.0 - 0.55 * smoothstep(0.3, 0.95, length(q));
      gl_FragColor = vec4(c, 1.0);
      #include <tonemapping_fragment>
      vec3 o = gl_FragColor.rgb; float l = dot(o, vec3(0.3, 0.59, 0.11)); o = mix(vec3(l), o, sat) + lift * (1.0 - l) * (1.0 - l); gl_FragColor.rgb = max(o, 0.0);
      #include <colorspace_fragment>
      gl_FragColor.rgb += (h21(gl_FragCoord.xy + fract(uT) * 61.0) - 0.5) * 0.018; }`,
    { s: { value: null }, b1: { value: null }, b2: { value: null }, b3: { value: null }, k: { value: bl[0] }, sat: { value: gr[0] }, lift: { value: C(gr[1]) }, uT: U.uT, asp: { value: 1 } }, true);
  function pass(m, target) { fsQuad.material = m; renderer.setRenderTarget(target); renderer.render(fsScene, fsCam); }
  function buildTargets() {
    const w = Math.round(W * dpr), h = Math.round(H * dpr);
    if (post) { post.main.dispose(); post.l.forEach((e) => { e.a.dispose(); e.b.dispose(); }); post = null; }
    if (mir) { mir.rt.dispose(); mir = null; }
    if (Q.bloom) post = { main: rtt(w, h, { samples: 4, depthBuffer: true }), l: [4, 8, 16].map((q) => ({ a: rtt(w / q | 0, h / q | 0), b: rtt(w / q | 0, h / q | 0) })) };
    if (Q.mirror && floors.length) mir = { rt: rtt(w >> 1, h >> 1, { depthBuffer: true, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }), cam: new THREE.PerspectiveCamera() };
    U.uMirK.value = mir ? CFG.mirror.k : 0; U.uMir.value = mir ? mir.rt.texture : null;
  }
  const nY = new THREE.Vector3(0, 1, 0), pl = new THREE.Plane(), clipP = new THREE.Vector4(), qv = new THREE.Vector4(), rotM = new THREE.Matrix4(), look = new THREE.Vector3(), po = new THREE.Vector3();
  function drawMirror() {                    // the scene once more from below the floor, half size
    const y = CFG.mirror.y || 0; if (camera.position.y <= y + 0.05) return;
    const vc = mir.cam; po.set(0, y, 0);
    vc.position.copy(camera.position); vc.position.y = 2 * y - camera.position.y;
    rotM.extractRotation(camera.matrixWorld);
    look.set(0, 0, -1).applyMatrix4(rotM).add(camera.position); look.y = 2 * y - look.y;
    vc.up.set(0, 1, 0).applyMatrix4(rotM).reflect(nY); vc.lookAt(look);
    vc.near = camera.near; vc.far = camera.far; vc.updateMatrixWorld(); vc.projectionMatrix.copy(camera.projectionMatrix);
    U.uMirM.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(vc.projectionMatrix).multiply(vc.matrixWorldInverse);
    pl.setFromNormalAndCoplanarPoint(nY, po).applyMatrix4(vc.matrixWorldInverse); clipP.set(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant);
    const P = vc.projectionMatrix, e = P.elements;
    qv.x = (Math.sign(clipP.x) + e[8]) / e[0]; qv.y = (Math.sign(clipP.y) + e[9]) / e[5]; qv.z = -1; qv.w = (1 + e[10]) / e[14];
    clipP.multiplyScalar(2 / clipP.dot(qv)); e[2] = clipP.x; e[6] = clipP.y; e[10] = clipP.z + 1 - 0.003; e[14] = clipP.w;
    for (const f of floors) f.visible = false;
    if (hazeObj) hazeObj.visible = false;
    renderer.setRenderTarget(mir.rt); renderer.clear(); renderer.render(scene, vc);
    for (const f of floors) f.visible = true;
    if (hazeObj) hazeObj.visible = true;
  }
  function draw() {
    renderer.info.reset();
    if (mir) drawMirror();
    if (!post) { renderer.setRenderTarget(null); renderer.render(scene, camera); return; }
    renderer.setRenderTarget(post.main); renderer.clear(); renderer.render(scene, camera);
    let src = post.main;
    post.l.forEach((e, i) => {
      mDown.uniforms.s.value = src.texture; mDown.uniforms.px.value.set(1 / src.width, 1 / src.height); mDown.uniforms.thr.value = i ? 0 : bl[1]; pass(mDown, e.a);
      mBlur.uniforms.s.value = e.a.texture; mBlur.uniforms.d.value.set(1 / e.a.width, 0); pass(mBlur, e.b);
      mBlur.uniforms.s.value = e.b.texture; mBlur.uniforms.d.value.set(0, 1 / e.a.height); pass(mBlur, e.a);
      src = e.a;
    });
    const u = mOut.uniforms; u.s.value = post.main.texture; u.b1.value = post.l[0].a.texture; u.b2.value = post.l[1].a.texture; u.b3.value = post.l[2].a.texture; u.asp.value = W / H;
    pass(mOut, null);
  }

  /* ---------------------------------------------------------------- loop */
  function resize() {
    W = innerWidth; H = innerHeight;
    maxDpr = Math.min(devicePixelRatio || 1, mob ? 1.5 : 1.6);
    dpr = Math.min(dpr0, maxDpr);
    renderer.setPixelRatio(dpr); renderer.setSize(W, H, false);
    camera.aspect = W / H; camera.updateProjectionMatrix();
    pxU.value = H * dpr / (2 * Math.tan(22 * Math.PI / 180)); if (updates.px) updates.px.value = dpr;
    buildTargets();
  }
  let dpr0 = 2;
  function govern(dt) {                      // too slow for a while: one step down (sharpness, reflection, bloom), never back up
    Q.ema += (dt * 1000 - Q.ema) * 0.05; Q.warm++;
    if (Q.warm < 90 || Q.ema < 27) { Q.slow = 0; return; }
    if (++Q.slow < 45) return;
    Q.slow = 0; Q.warm = 0; Q.ema = 16;
    if (dpr > 1.05) dpr0 = 1; else if (Q.mirror && mir) Q.mirror = false; else if (dpr > 0.8) dpr0 = 0.75; else if (Q.bloom) Q.bloom = false; else if (dpr > 0.6) dpr0 = 0.55; else { Q.warm = -1e9; return; }
    resize();
  }
  const axisMap = { x: "x", y: "z", z: "y" };        // Blender axis -> three.js axis (Y up)
  const MIN = 1000 / 100;                            // at most about 90 pictures a second, every second one on fast screens
  function loop(now) {
    raf = 0;
    if (!ready) return;
    const anim = moving() && !doc.hidden;
    if (anim && last && now - last < MIN) { raf = requestAnimationFrame(loop); return; }
    const raw = last ? (now - last) / 1000 : 0.016, dt = Math.min(0.1, raw);
    last = now;
    if (anim) { t += dt; if (raw < 0.5) govern(raw); }
    U.uT.value = t + 40;
    if (view.on) {
      if (view.tour && anim) {                   // the tour runs the path back and forth, about a minute each way
        view.p += dt * 0.017 * view.dir;
        if (view.p >= 1) { view.p = 1; view.dir = -1; } else if (view.p <= 0) { view.p = 0; view.dir = 1; }
      }
      progress = view.p;
    } else readScroll();
    shown += (progress - shown) * (anim ? 1 - Math.pow(0.002, dt) : 1);
    cpx += (ptx - cpx) * Math.min(1, dt * 3); cpy += (pty - cpy) * Math.min(1, dt * 3);
    const tilt = sampleCam(shown), pk = (view.on ? 2.2 : 1) * clamp(near * 0.035, 0.04, 1.4);    // the pointer looks around, further when nothing else is on screen
    rt3.subVectors(tmpL, tmpP).cross(up3).normalize();
    off.copy(rt3).multiplyScalar((cpx + Math.sin(t * 0.21) * 0.22) * pk); off.y += (-cpy * 0.5 + Math.sin(t * 0.17) * 0.14) * pk;
    camera.position.copy(tmpP).add(off); camera.lookAt(tmpL); if (tilt) camera.rotateX(tilt);
    camera.updateMatrixWorld();

    const fl = (ph, sp) => 0.84 + 0.16 * Math.sin(t * sp + ph) * Math.sin(t * sp * 0.37 + ph * 2);
    for (const e of flick) {
      const n = e.name, drop = /^win_/.test(n) && Math.sin(t * 13 + e.ph * 5) > 0.992 ? 0.5 : 1, blink = /beacon/.test(n) ? (Math.sin(t * 3) > 0.3 ? 1 : 0.1) : 1;
      e.uK.value = e.base * fl(e.ph, /pumpkin|fire|candle/.test(n) ? 7 : 1.6) * drop * blink;
    }
    for (const s of spins) s.o.rotation[axisMap[s.axis]] = s.r0 + t * s.rpm / 60 * TAU * (s.axis === "y" ? -1 : 1);
    for (const b of bobs) { b.o.position.y = b.y + Math.sin(t * 0.6 + b.ph) * b.k; b.o.rotation.z = b.rz + Math.sin(t * 0.43 + b.ph * 2) * 0.04; }
    for (const s of swings) s.o.rotation[s.ax] = s.r0 + Math.sin(t / s.per * TAU + s.ph) * s.a;
    for (const f of followers) {
      const ud = f.o.userData; let u = (t / f.per + (ud.off || 0) + 1) % 1; if (!f.path.closed && !ud.wrap) u = 0.5 - 0.5 * Math.cos(u * TAU);
      f.path.c.getPointAt(u, f.o.position); f.path.c.getTangentAt(u, tmpF); if (f.path.closed || ud.wrap) f.o.rotation.y = Math.atan2(tmpF.x, tmpF.z);
    }
    for (const p of pulses) {
      const f = (t / p.per + p.ph) % 1; p.o.scale.setScalar(0.15 + 0.85 * f);
      for (const q of p.mats) q.opacity = 0.9 * (1 - f) * Math.min(1, f * 6);
    }
    for (const g of ghosts) { g.o.position.y = g.y + Math.sin(t * 0.9 + g.ph) * 0.25; g.o.rotation.y = Math.sin(t * 0.3 + g.ph) * 0.35; }
    if (fps) {                                      // first person: hand and torch hang on the camera and follow the look a little late
      const fk = Math.tan(camera.fov * Math.PI / 360) / Math.tan(25 * Math.PI / 180), asp = clamp(W / H / 1.78, 0.34, 1.15);
      fps.position.copy(camera.position); fps.quaternion.copy(camera.quaternion); fps.scale.setScalar(fk);
      fps.translateX((asp - 1) * 0.40 * fk + cpx * 0.02 + Math.sin(t * 0.9) * 0.006); fps.translateY(Math.sin(t * 1.8) * 0.005 + (asp < 0.6 ? 0.02 : 0)); fps.rotateY(-cpx * 0.05); fps.rotateX(-cpy * 0.04);
      if (torch) {
        torch.position.copy(camera.position); torch.target.position.set(0.10 + cpx * 0.25, -0.20 - cpy * 0.12, -1).applyQuaternion(camera.quaternion).multiplyScalar(6).add(camera.position);
        torch.position.lerp(torch.target.position, 0.22); torch.target.updateMatrixWorld(); const dm = CFG.torch.dim, dk = dm ? 1 - (1 - dm[1]) * Math.max(0, 1 - Math.abs(shown * (camKeys.length - 1) - dm[0])) : 1;   // dimmed at one stop that has light of its own (the campfire)
        torch.intensity = CFG.torch.i * dk * (Math.sin(t * 0.7) * Math.sin(t * 11.3) > 0.97 ? 0.55 : 1);
      }
    }
    for (const u of updates) u(t, dt);

    draw();
    if (anim) raf = requestAnimationFrame(loop);
  }
  function kick() { if (!raf && ready) raf = requestAnimationFrame(loop); }

  /* ------------------------------------------------- background-only view */
  const view = { on: false, p: 0, tour: false, dir: 1 };
  window.TORSCENE = {
    setView(on) {
      view.on = !!on;
      if (view.on) { readScroll(); view.p = progress; view.dir = 1; } else view.tour = false;
      root.classList.toggle("s3d-view", view.on);
      kick();
    },
    setProgress(p) { view.p = clamp(p, 0, 1); kick(); },
    setTour(on) { view.tour = !!on; kick(); },
    get progress() { return view.on ? view.p : progress; },
    get tour() { return view.tour; },
    stats: () => (view.on ? (progress = view.p) : readScroll(), { calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, sceneTris: Math.round(tris), ms: +Q.ema.toFixed(1), rest: +Math.abs(progress - shown).toFixed(4), dpr, bloom: !!post, mirror: !!mir }),
  };
  addEventListener("resize", () => { if (ready) { resize(); kick(); } });
  addEventListener("scroll", kick, { passive: true });
  doc.addEventListener("visibilitychange", kick);
  addEventListener("pointermove", (e) => {
    if (!mqFine.matches || !moving()) return;
    ptx = (e.clientX / innerWidth - 0.5) * 2; pty = (e.clientY / innerHeight - 0.5) * 2; kick();
  }, { passive: true });
  new MutationObserver(kick).observe(root, { attributes: true, attributeFilter: ["data-fx", "data-theme"] });
}

if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", boot); else boot();
