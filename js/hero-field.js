/* Hero: Pixel ordnen sich zu einem Raster (aus Chaos wird Ordnung).
   Eigener WebGL2-Shader, ein Draw-Call mit Instanzen. Ohne WebGL2, bei reduzierter
   Bewegung oder Datensparmodus bleibt das CSS-Poster stehen. */

const VERT = `#version 300 es
precision highp float;
layout(location=0) in vec2 aQuad;
layout(location=1) in vec2 aCell;
layout(location=2) in vec4 aSeed;
uniform vec2 uRes;
uniform float uCell;
uniform float uTime;
uniform float uIntro;
uniform vec3 uPointer;
out vec4 vColor;

const vec3 VIOLET = vec3(0.243, 0.008, 0.690);
const vec3 LILAC  = vec3(0.416, 0.231, 0.878);
const vec3 CYAN   = vec3(0.176, 0.843, 0.925);

float easeOut(float t) { t = clamp(t, 0.0, 1.0); return 1.0 - pow(1.0 - t, 4.0); }

void main() {
  vec2 base = (aCell + 0.5) * uCell;
  vec2 uv = base / uRes;

  // Einblendung: jedes Pixel fliegt aus einer zufälligen Lage in seine Zelle
  float p = easeOut((uIntro - aSeed.z * 0.55) / 0.75);
  vec2 scatter = (aSeed.xy - 0.5) * vec2(uRes.x * 0.9, uRes.y * 1.1);
  vec2 pos = base + scatter * (1.0 - p);

  // Zeiger schiebt Pixel weg und hellt sie auf
  vec2 d = base - uPointer.xy;
  float dist = length(d);
  float r = uCell * 5.5;
  float push = smoothstep(r, 0.0, dist) * uPointer.z;
  pos += (dist > 0.001 ? d / dist : vec2(0.0)) * push * uCell * 0.9;

  // Ruhige Welle, die durch das Raster läuft
  float wave = sin(aCell.x * 0.32 + uTime * 0.7) * cos(aCell.y * 0.27 - uTime * 0.5);
  float size = uCell * (0.24 + 0.12 * wave + 0.16 * push) * mix(0.4, 1.0, p);

  // Maske wie beim Poster: Ellipse rechts oben, links unten frei für den Text
  vec2 m = (uv - vec2(0.78, 0.34)) / vec2(0.70, 0.75);
  float mask = 1.0 - smoothstep(0.0, 1.0, length(m));
  mask = pow(mask, 0.85);

  vec3 col = mix(VIOLET, LILAC, smoothstep(0.25, 0.6, uv.x + uv.y * 0.15));
  col = mix(col, CYAN, smoothstep(0.62, 0.95, uv.x - uv.y * 0.12));
  float spark = step(0.965, aSeed.w);
  col = mix(col, CYAN, max(spark, push * 0.8));

  float alpha = clamp(mask * (0.62 + 0.28 * wave) + push * 0.6 + spark * mask * 0.35, 0.0, 1.0);
  alpha *= smoothstep(0.0, 0.25, p);

  vec2 corner = pos + (aQuad - 0.5) * size;
  vec2 clip = corner / uRes * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
  vColor = vec4(col * alpha, alpha);
}`;

const FRAG = `#version 300 es
precision mediump float;
in vec4 vColor;
out vec4 outColor;
void main() { outColor = vColor; }`;

function compile(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { gl.deleteShader(s); return null; }
  return s;
}

export function initHeroField(canvas, { reduced = false } = {}) {
  if (!canvas || reduced) return null;
  const conn = navigator.connection;
  if (conn && conn.saveData) return null;
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'low-power' });
  if (!gl) return null;

  const vs = compile(gl, gl.VERTEX_SHADER, VERT);
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return null;
  const prog = gl.createProgram();
  gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.deleteShader(vs); gl.deleteShader(fs);

  const U = {};
  ['uRes', 'uCell', 'uTime', 'uIntro', 'uPointer'].forEach(n => (U[n] = gl.getUniformLocation(prog, n)));

  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const inst = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, inst);
  gl.enableVertexAttribArray(1);
  gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 24, 0);
  gl.vertexAttribDivisor(1, 1);
  gl.enableVertexAttribArray(2);
  gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 24, 8);
  gl.vertexAttribDivisor(2, 1);

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  const hero = canvas.closest('.hero');
  let w = 0, h = 0, dpr = 1, cell = 28, count = 0;
  let raf = 0, running = false, visible = true, inView = true, lost = false;
  let t0 = 0, last = 0;
  const pointer = { x: -9999, y: -9999, s: 0, target: 0 };

  function resize() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, r.width < 720 ? 1.5 : 1.75);
    w = Math.max(1, r.width); h = Math.max(1, r.height);
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    cell = Math.min(34, Math.max(22, w * 0.024));
    const cols = Math.ceil(w / cell), rows = Math.ceil(h / cell);
    count = cols * rows;
    const data = new Float32Array(count * 6);
    let i = 0;
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      data[i++] = x; data[i++] = y;
      data[i++] = Math.random(); data[i++] = Math.random();
      // Verzögerung: von rechts oben nach links unten
      data[i++] = Math.min(1, Math.max(0, (1 - x / cols) * 0.6 + (y / rows) * 0.4 + (Math.random() - 0.5) * 0.25));
      data[i++] = Math.random();
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, inst);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    gl.viewport(0, 0, canvas.width, canvas.height);
  }

  function frame(now) {
    raf = 0;
    if (!running || lost) return;
    if (!t0) t0 = now;
    const dt = Math.min(0.05, (now - (last || now)) / 1000);
    last = now;
    pointer.s += (pointer.target - pointer.s) * Math.min(1, dt * 6);
    const t = (now - t0) / 1000;
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(prog);
    gl.uniform2f(U.uRes, w, h);
    gl.uniform1f(U.uCell, cell);
    gl.uniform1f(U.uTime, t);
    gl.uniform1f(U.uIntro, Math.min(2, t / 2.2));
    gl.uniform3f(U.uPointer, pointer.x, pointer.y, pointer.s);
    gl.bindVertexArray(vao);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, count);
    if (hero && !hero.classList.contains('is-live')) hero.classList.add('is-live');
    raf = requestAnimationFrame(frame);
  }
  function play() {
    if (running || lost || !visible || !inView) return;
    running = true; last = 0;
    raf = requestAnimationFrame(frame);
  }
  function pause() { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; }

  // Zeiger: nur Werte merken, gelesen wird im nächsten Frame
  function onMove(e) {
    const r = canvas.getBoundingClientRect();
    pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top; pointer.target = 1;
  }
  function onLeave() { pointer.target = 0; }
  function onVis() { visible = document.visibilityState === 'visible'; visible ? play() : pause(); }
  function onBlur() { pointer.target = 0; }
  function onLost(e) { e.preventDefault(); lost = true; pause(); if (hero) hero.classList.remove('is-live'); }

  let resizeTimer = 0, lastW = 0;
  function onResize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const nw = canvas.getBoundingClientRect().width;
      if (Math.abs(nw - lastW) < 2) return; // Mobile-Adressleiste ändert nur die Höhe
      lastW = nw; resize();
    }, 150);
  }

  const io = new IntersectionObserver(([en]) => { inView = en.isIntersecting; inView ? play() : pause(); }, { threshold: 0 });
  const target = hero || canvas;
  target.addEventListener('pointermove', onMove, { passive: true });
  target.addEventListener('pointerleave', onLeave);
  target.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') onLeave(); });
  target.addEventListener('pointercancel', onLeave);
  document.addEventListener('visibilitychange', onVis);
  addEventListener('blur', onBlur);
  addEventListener('resize', onResize);
  canvas.addEventListener('webglcontextlost', onLost);

  resize(); lastW = w;
  io.observe(canvas);
  play();

  return {
    destroy() {
      pause();
      io.disconnect();
      target.removeEventListener('pointermove', onMove);
      target.removeEventListener('pointerleave', onLeave);
      target.removeEventListener('pointercancel', onLeave);
      document.removeEventListener('visibilitychange', onVis);
      removeEventListener('blur', onBlur);
      removeEventListener('resize', onResize);
      canvas.removeEventListener('webglcontextlost', onLost);
      gl.deleteBuffer(quad); gl.deleteBuffer(inst); gl.deleteVertexArray(vao); gl.deleteProgram(prog);
      if (hero) hero.classList.remove('is-live');
    }
  };
}

const canvas = document.querySelector('.hero__canvas');
if (canvas) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  try { window.HERO_FIELD = initHeroField(canvas, { reduced }); } catch (e) { window.HERO_FIELD = null; }
}
