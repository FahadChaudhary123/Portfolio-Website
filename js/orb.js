/* =============================================================
   orb.js — the 3D "neural core" in the hero.

   A sphere of nodes wired to their nearest neighbours, rendered in
   real 3D (rotation + perspective projection) on a 2D canvas, so it
   needs no library and stays light on phones. Signals travel along
   the wires, a few nodes carry stack labels, and two satellites
   orbit on tilted rings.

   Input:  mouse tilts it (desktop), scrolling spins it (everywhere).
   Cost:   the loop stops when the hero is off screen or the tab is
           hidden; reduced-motion users get one still frame.
   ============================================================= */
(() => {
"use strict";

const canvas = document.getElementById("orb");
if (!canvas || !canvas.getContext) return;
const ctx = canvas.getContext("2d");

const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const COARSE  = matchMedia("(pointer: coarse)").matches;
const SMALL   = () => innerWidth <= 1024;

const LABELS = ["React", "Next.js", "Node.js", "Express", "MongoDB", "Redis",
                "Gemini", "RAG", "Python", "Agents", "JWT", "Tailwind"];

/* ---------- geometry ---------------------------------------- */
const N = COARSE ? 96 : 150;
const pts = [];
const golden = Math.PI * (3 - Math.sqrt(5));
for (let i = 0; i < N; i++) {
  const y = 1 - (i / (N - 1)) * 2;           // fibonacci sphere: even spread
  const r = Math.sqrt(1 - y * y);
  const t = golden * i;
  pts.push({ x: Math.cos(t) * r, y, z: Math.sin(t) * r, label: null, flash: 0 });
}

/* spread the labels over the sphere rather than bunching them */
LABELS.forEach((l, k) => { pts[Math.floor((k + 0.5) * N / LABELS.length)].label = l; });

/* wire each node to its 3 nearest neighbours (deduplicated) */
const edges = [];
const adj = pts.map(() => []);
const seen = new Set();
pts.forEach((p, i) => {
  pts.map((q, j) => ({ j, d: i === j ? Infinity : (p.x - q.x) ** 2 + (p.y - q.y) ** 2 + (p.z - q.z) ** 2 }))
     .sort((a, b) => a.d - b.d).slice(0, 3)
     .forEach(({ j }) => {
       const key = i < j ? i + "-" + j : j + "-" + i;
       if (seen.has(key)) return;
       seen.add(key);
       edges.push([i, j]);
       adj[i].push(j); adj[j].push(i);
     });
});

/* signals hop node to node along the wires */
const signals = Array.from({ length: COARSE ? 7 : 12 }, () => {
  const a = Math.floor(Math.random() * N);
  return { a, b: adj[a][0], t: Math.random(), sp: 0.6 + Math.random() * 0.7 };
});

/* ---------- colours follow the theme ------------------------ */
let C = {};
function readTheme() {
  const cs = getComputedStyle(document.documentElement);
  const hex = (v, f) => {
    const m = (cs.getPropertyValue(v).trim() || f).match(/^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i);
    return m ? m.slice(1).map((h) => parseInt(h, 16)) : [124, 92, 255];
  };
  C = {
    a: hex("--accent", "#7c5cff"),
    b: hex("--accent-2", "#22d3ee"),
    text: document.documentElement.dataset.theme === "light" ? [40, 44, 60] : [233, 236, 245],
  };
}
const mix = (p, q, t) => p.map((v, i) => Math.round(v + (q[i] - v) * t));
const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a.toFixed(3)})`;

/* ---------- sizing ------------------------------------------ */
let W = 0, H = 0, dpr = 1, R = 0;
function resize() {
  const box = canvas.getBoundingClientRect();
  dpr = Math.min(devicePixelRatio || 1, COARSE ? 1.5 : 2);
  W = box.width; H = box.height;
  canvas.width = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
  R = Math.min(W, H) * 0.36;
  if (!running) draw(0);
}

/* ---------- motion state ------------------------------------ */
let yaw = 0.6, pitch = -0.35;
let tiltX = 0, tiltY = 0, aimX = 0, aimY = 0;
let spin = 0, lastScroll = scrollY;

if (!COARSE) {
  addEventListener("mousemove", (e) => {
    aimX = (e.clientX / innerWidth - 0.5);
    aimY = (e.clientY / innerHeight - 0.5);
  }, { passive: true });
}
addEventListener("scroll", () => {
  spin += (scrollY - lastScroll) * 0.0025;      // scroll velocity becomes spin
  lastScroll = scrollY;
}, { passive: true });

/* ---------- render ------------------------------------------ */
const proj = new Array(N);
function project(p, cy, sy, cp, sp) {
  const x1 = p.x * cy - p.z * sy;               // yaw (around Y)
  const z1 = p.x * sy + p.z * cy;
  const y2 = p.y * cp - z1 * sp;                // pitch (around X)
  const z2 = p.y * sp + z1 * cp;
  const f = 3.2 / (3.2 - z2);                   // perspective
  return { x: W / 2 + x1 * R * f, y: H / 2 + y2 * R * f, z: z2, f };
}

function draw(dt) {
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);

  const ya = yaw + tiltX * 0.9, pa = pitch + tiltY * 0.6;
  const cy = Math.cos(ya), sy = Math.sin(ya), cp = Math.cos(pa), sp = Math.sin(pa);
  for (let i = 0; i < N; i++) proj[i] = project(pts[i], cy, sy, cp, sp);

  /* soft core glow */
  const g = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, R * 1.25);
  g.addColorStop(0, rgba(C.a, 0.22));
  g.addColorStop(0.55, rgba(C.b, 0.06));
  g.addColorStop(1, rgba(C.b, 0));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  /* orbit rings + satellites (drawn as tilted ellipses in 3D) */
  const now = performance.now() / 1000;
  [[1.42, 0.9, 0.35], [1.62, -0.5, -0.22]].forEach(([rr, tilt, speed], k) => {
    ctx.beginPath();
    for (let s = 0; s <= 64; s++) {
      const a = (s / 64) * Math.PI * 2;
      const q = project({ x: Math.cos(a) * rr, y: Math.sin(a) * rr * Math.sin(tilt), z: Math.sin(a) * rr * Math.cos(tilt) }, cy, sy, cp, sp);
      s ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y);
    }
    ctx.strokeStyle = rgba(k ? C.b : C.a, 0.16);
    ctx.lineWidth = 1;
    ctx.stroke();

    const a = now * speed * (REDUCED ? 0 : 1) + k * 2;
    const s = project({ x: Math.cos(a) * rr, y: Math.sin(a) * rr * Math.sin(tilt), z: Math.sin(a) * rr * Math.cos(tilt) }, cy, sy, cp, sp);
    const sr = 3.2 * s.f;
    const sg = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, sr * 4);
    sg.addColorStop(0, rgba(k ? C.b : C.a, 0.9));
    sg.addColorStop(1, rgba(k ? C.b : C.a, 0));
    ctx.fillStyle = sg;
    ctx.beginPath(); ctx.arc(s.x, s.y, sr * 4, 0, Math.PI * 2); ctx.fill();
  });

  /* wires: dim at the back, bright at the front */
  ctx.lineWidth = 1;
  for (const [i, j] of edges) {
    const p = proj[i], q = proj[j];
    const depth = ((p.z + q.z) / 2 + 1) / 2;    // 0 back .. 1 front
    ctx.strokeStyle = rgba(mix(C.a, C.b, depth), 0.06 + depth * 0.32);
    ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
  }

  /* nodes */
  for (let i = 0; i < N; i++) {
    const p = proj[i], pt = pts[i];
    const depth = (p.z + 1) / 2;
    const r = (pt.label ? 2.6 : 1.5) * p.f + pt.flash * 3;
    ctx.fillStyle = rgba(mix(C.a, C.b, depth), 0.25 + depth * 0.75);
    ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill();
    pt.flash *= 0.92;
  }

  /* signals */
  for (const s of signals) {
    if (dt) {
      s.t += s.sp * dt;
      if (s.t >= 1) {
        pts[s.b].flash = 1;
        const next = adj[s.b];
        s.a = s.b; s.b = next[Math.floor(Math.random() * next.length)]; s.t = 0;
      }
    }
    const p = proj[s.a], q = proj[s.b];
    const x = p.x + (q.x - p.x) * s.t, y = p.y + (q.y - p.y) * s.t;
    const depth = ((p.z + q.z) / 2 + 1) / 2;
    const sg = ctx.createRadialGradient(x, y, 0, x, y, 7);
    sg.addColorStop(0, rgba([255, 255, 255], 0.35 + depth * 0.65));
    sg.addColorStop(0.35, rgba(C.b, 0.5 * depth + 0.1));
    sg.addColorStop(1, rgba(C.b, 0));
    ctx.fillStyle = sg;
    ctx.beginPath(); ctx.arc(x, y, 7, 0, Math.PI * 2); ctx.fill();
  }

  /* labels on front-facing tagged nodes (desktop only: on phones the
     orb sits behind the heading, and text on text would be noise) */
  if (!SMALL()) {
    ctx.font = "500 11px 'JetBrains Mono', ui-monospace, monospace";
    ctx.textBaseline = "middle";
    for (let i = 0; i < N; i++) {
      const pt = pts[i], p = proj[i];
      if (!pt.label || p.z < 0.05) continue;
      const a = Math.min(1, (p.z - 0.05) * 2.2);
      const w = ctx.measureText(pt.label).width + 14;
      const bx = p.x + 8, by = p.y - 11;
      ctx.fillStyle = rgba(C.text, 0.06 * a);
      ctx.strokeStyle = rgba(C.b, 0.35 * a);
      ctx.beginPath(); ctx.roundRect ? ctx.roundRect(bx, by, w, 22, 7) : ctx.rect(bx, by, w, 22);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = rgba(C.text, 0.9 * a);
      ctx.fillText(pt.label, bx + 7, by + 11);
    }
  }
}

/* ---------- loop -------------------------------------------- */
let running = false, visible = true, last = 0;
function frame(now) {
  if (!running) return;
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;

  tiltX += (aimX - tiltX) * 0.05;
  tiltY += (aimY - tiltY) * 0.05;
  spin *= 0.92;
  yaw += dt * 0.16 + spin * 0.12;

  draw(dt);
  requestAnimationFrame(frame);
}
function start() {
  if (running || REDUCED || !visible || document.hidden) return;
  running = true; last = performance.now();
  requestAnimationFrame(frame);
}
function stop() { running = false; }

readTheme();
resize();
addEventListener("resize", resize, { passive: true });
document.addEventListener("themechange", () => { readTheme(); if (!running) draw(0); });
document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
new IntersectionObserver(([en]) => {
  visible = en.isIntersecting;
  visible ? start() : stop();
}, { threshold: 0 }).observe(canvas);

/* fade in once the preloader has gone */
requestAnimationFrame(() => canvas.classList.add("is-in"));
start();
})();
