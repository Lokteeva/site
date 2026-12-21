<script setup lang="ts">
/**
 * LiquidGradient — фоновая анимация «жидкий градиент» на WebGL (без зависимостей).
 *
 * Полноэкранный шейдер: шум fbm с двойным искажением координат (domain warping)
 * медленно течёт, а значение шума раскладывается по палитре от тёмного к яркому.
 * Холст рисуется в уменьшенном разрешении (картинка мягкая, так дешевле) и растягивается CSS.
 *
 * Использование: <LiquidGradient class="hero-bg" /> внутри блока с position: relative,
 * или со слотом — контент ляжет поверх: <LiquidGradient>…</LiquidGradient>.
 */
import { onBeforeUnmount, onMounted, ref } from "vue";

interface Props {
  /** цвета от тёмного к яркому, 2–4 шт., hex */
  colors?: string[];
  /** скорость течения, 1 — по умолчанию */
  speed?: number;
  /** размер «пятен»: больше — крупнее */
  scale?: number;
  /** сила завихрений, 0..2 */
  warp?: number;
  /** резкость границ между цветами, 0..1 */
  contrast?: number;
  /** зерно против полос на градиенте, 0..0.1 */
  grain?: number;
  /** реакция на курсор, 0..1; 0 — выключить */
  mouse?: number;
  /** доля разрешения холста (0.25..1): меньше — дешевле и мягче */
  resolution?: number;
}

const props = withDefaults(defineProps<Props>(), {
  colors: () => ["#000000", "#000a66", "#0019ff", "#2440ff"],
  speed: 1,
  scale: 1.25,
  warp: 1,
  contrast: 0.4,
  grain: 0.03,
  mouse: 0.35,
  resolution: 0.3,
});

const root = ref<HTMLElement | null>(null);
const canvas = ref<HTMLCanvasElement | null>(null);
const noGL = ref(false);

const VS = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FS = `
precision highp float;
uniform vec2 uRes;
uniform float uTime, uScale, uWarp, uContrast, uGrain, uMouseAmt;
uniform vec2 uMouse;          // 0..1
uniform vec3 uC0, uC1, uC2, uC3;

// гладкий градиентный шум + fbm из трёх октав (без мелкой «дымной» детализации)
vec2 grad(vec2 i) {
  float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5453) * 6.2831853;
  return vec2(cos(a), sin(a));
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = dot(grad(i), f);
  float b = dot(grad(i + vec2(1, 0)), f - vec2(1, 0));
  float c = dot(grad(i + vec2(0, 1)), f - vec2(0, 1));
  float d = dot(grad(i + vec2(1, 1)), f - vec2(1, 1));
  return 0.5 + 0.7 * mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.6;
  mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 3; i++) { v += a * noise(p); p = r * p * 1.9 + 1.7; a *= 0.4; }
  return v / 0.936;
}
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = (uv - 0.5) * vec2(uRes.x / uRes.y, 1.0) * (1.1 / uScale);
  float t = uTime;

  // курсор слегка «тянет» поток
  vec2 m = (uMouse - 0.5) * vec2(uRes.x / uRes.y, 1.0) * (1.1 / uScale);
  p += (m - p) * uMouseAmt * 0.3 * exp(-dot(p - m, p - m) * 2.0);

  // двойное искажение координат: крупные плавные «языки»
  vec2 q = vec2(fbm(p + vec2(0.0, 0.3 * t)), fbm(p + vec2(5.2, 1.3) - 0.25 * t));
  vec2 r = vec2(fbm(p + 1.8 * uWarp * q + vec2(1.7, 9.2) + 0.2 * t),
                fbm(p + 1.8 * uWarp * q + vec2(8.3, 2.8) - 0.17 * t));
  float f = fbm(p + 1.6 * uWarp * r);

  // палитра: тёмный → глубокий → основной → блик
  float k = mix(0.26, 0.07, uContrast);
  float v = smoothstep(0.5 - k, 0.5 + k, f + 0.25 * (q.x - 0.5));
  vec3 col = mix(uC0, uC1, smoothstep(0.0, 0.35, v));
  col = mix(col, uC2, smoothstep(0.3, 0.7, v));
  col = mix(col, uC3, smoothstep(0.8, 1.0, v) * smoothstep(0.5, 0.75, r.y));

  // зерно — убирает полосы на плавных переходах
  col += (hash(gl_FragCoord.xy + fract(t * 7.0) * 91.0) - 0.5) * uGrain;
  gl_FragColor = vec4(col, 1.0);
}`;

let gl: WebGLRenderingContext | null = null;
let prog: WebGLProgram;
const U: Record<string, WebGLUniformLocation | null> = {};

let W = 0,
  H = 0;

function hexToRgb(hex: string): [number, number, number] {
  let h = hex.replace("#", "");
  if (h.length === 3)
    h = h
      .split("")
      .map((c) => c + c)
      .join("");
  const n = parseInt(h, 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

type RGB = [number, number, number];
type Palette4 = [RGB, RGB, RGB, RGB];

function palette(): Palette4 {
  const c = props.colors.length ? props.colors : ["#000", "#fff"];
  // ровно 4 цвета: недостающие тянем от соседей
  const pick = (i: number): RGB =>
    hexToRgb(c[Math.min(c.length - 1, Math.round((i * (c.length - 1)) / 3))]!);
  if (c.length >= 4) {
    const s = c.slice(0, 4).map(hexToRgb);
    return [s[0]!, s[1]!, s[2]!, s[3]!];
  }
  return [pick(0), pick(1), pick(2), pick(3)];
}

// гарантированный доступ к uniform-локации: undefined -> null (null допустим, вызов игнорируется)
function u(name: string): WebGLUniformLocation | null {
  return U[name] ?? null;
}

function compile(type: number, src: string) {
  const s = gl!.createShader(type)!;
  gl!.shaderSource(s, src);
  gl!.compileShader(s);
  if (!gl!.getShaderParameter(s, gl!.COMPILE_STATUS))
    throw new Error(gl!.getShaderInfoLog(s) || "shader");
  return s;
}

function initGL() {
  gl = canvas.value!.getContext("webgl", {
    antialias: false,
    alpha: false,
    preserveDrawingBuffer: false,
  });
  if (!gl) {
    noGL.value = true;
    return;
  }
  prog = gl.createProgram()!;
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VS));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FS));
  gl.bindAttribLocation(prog, 0, "aPos");
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS))
    throw new Error(gl.getProgramInfoLog(prog) || "link");
  for (const n of [
    "uRes",
    "uTime",
    "uScale",
    "uWarp",
    "uContrast",
    "uGrain",
    "uMouseAmt",
    "uMouse",
    "uC0",
    "uC1",
    "uC2",
    "uC3",
  ])
    U[n] = gl.getUniformLocation(prog, n);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  ); // один большой треугольник
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.useProgram(prog);
}

function resize() {
  if (!gl || !canvas.value) return;
  const rect = canvas.value.getBoundingClientRect();
  const k =
    Math.min(window.devicePixelRatio || 1, 2) *
    Math.min(1, Math.max(0.25, props.resolution));
  W = Math.max(1, Math.round(rect.width * k));
  H = Math.max(1, Math.round(rect.height * k));
  canvas.value.width = W;
  canvas.value.height = H;
  gl.viewport(0, 0, W, H);
}

// курсор: целевая и сглаженная позиция
const mouseT = { x: 0.5, y: 0.5 };
const mouseS = { x: 0.5, y: 0.5 };
function onPointerMove(e: PointerEvent) {
  if (!root.value) return;
  const r = root.value.getBoundingClientRect();
  mouseT.x = (e.clientX - r.left) / r.width;
  mouseT.y = 1 - (e.clientY - r.top) / r.height;
}

let raf = 0,
  last = 0,
  time = 0,
  onScreen = true,
  reduced = false;
function frame(now: number) {
  const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
  last = now;
  if (!reduced) time += dt * 0.35 * props.speed;
  mouseS.x += (mouseT.x - mouseS.x) * 0.04;
  mouseS.y += (mouseT.y - mouseS.y) * 0.04;
  if (gl && onScreen && W) {
    const [c0, c1, c2, c3] = palette();
    gl.uniform2f(u("uRes"), W, H);
    gl.uniform1f(u("uTime"), time);
    gl.uniform1f(u("uScale"), Math.max(0.1, props.scale));
    gl.uniform1f(u("uWarp"), props.warp);
    gl.uniform1f(u("uContrast"), Math.min(1, Math.max(0, props.contrast)));
    gl.uniform1f(u("uGrain"), props.grain);
    gl.uniform1f(u("uMouseAmt"), props.mouse);
    gl.uniform2f(u("uMouse"), mouseS.x, mouseS.y);
    gl.uniform3f(u("uC0"), c0[0], c0[1], c0[2]);
    gl.uniform3f(u("uC1"), c1[0], c1[1], c1[2]);
    gl.uniform3f(u("uC2"), c2[0], c2[1], c2[2]);
    gl.uniform3f(u("uC3"), c3[0], c3[1], c3[2]);

    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  raf = requestAnimationFrame(frame);
}

let ro: ResizeObserver | null = null;
let io: IntersectionObserver | null = null;
onMounted(() => {
  reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  try {
    initGL();
  } catch (err) {
    console.error(err);
    noGL.value = true;
  }
  if (noGL.value || !root.value) return;
  ro = new ResizeObserver(resize);
  ro.observe(root.value);
  io = new IntersectionObserver((entries) => {
    onScreen = entries[0]?.isIntersecting ?? true;
  });
  io.observe(root.value);
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  resize();
  raf = requestAnimationFrame(frame);
});
onBeforeUnmount(() => {
  cancelAnimationFrame(raf);
  ro?.disconnect();
  io?.disconnect();
  window.removeEventListener("pointermove", onPointerMove);
  gl?.getExtension("WEBGL_lose_context")?.loseContext();
  gl = null;
});
</script>

<template>
  <div
    ref="root"
    class="liquid"
    :style="
      noGL
        ? {
            background: `radial-gradient(120% 90% at 70% 30%, ${colors[2] ?? colors[colors.length - 1]}, ${colors[0]} 70%)`,
          }
        : undefined
    "
  >
    <canvas
      v-show="!noGL"
      ref="canvas"
      class="liquid__canvas"
      aria-hidden="true"
    />
    <div v-if="$slots.default" class="liquid__content"><slot /></div>
  </div>
</template>

<style scoped>
.liquid {
  position: relative;
  overflow: hidden;
  background: #000;
}
.liquid__canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
}
.liquid__content {
  position: relative;
  z-index: 1;
  height: 100%;
}
</style>
