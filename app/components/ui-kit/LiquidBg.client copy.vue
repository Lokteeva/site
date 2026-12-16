<!--
  Анимированный фон Wave Gradient (как в Framer) для Nuxt 3 / Vue 3.

  Суффикс .client — Nuxt рендерит компонент только в браузере (WebGL на сервере не нужен).
  Положить в components/ и использовать:

    <section class="hero">
      <LiquidBg />                       ← параметры по умолчанию = как на Framer
      <div class="content">…</div>
    </section>

  .hero { position: relative; overflow: hidden; }
  .hero .content { position: relative; z-index: 1; }
-->
<template>
  <canvas ref="canvas" class="liquid-bg" aria-hidden="true" />
</template>

<script setup lang="ts">
import { ref, watch, onMounted, onBeforeUnmount } from "vue";

const props = withDefaults(
  defineProps<{
    colors?: string[]; // 4 цвета
    seed?: number;
    speed?: number;
    freqX?: number;
    freqY?: number;
    angle?: number; // градусы
    amplitude?: number;
    softness?: number;
    blend?: number; // 0 — простой градиент, 1 — с волнами
    time?: number; // если задано — застывший кадр, секунды
  }>(),
  {
    colors: () => ["#eff6ff", "#213fff", "#eff6ff", "#eff6ff"],
    seed: 61,
    speed: 1.19,
    freqX: 5.2,
    freqY: 6,
    angle: 97,
    amplitude: 3,
    softness: 0.01,
    blend: 1,
    time: undefined,
  },
);

const canvas = ref<HTMLCanvasElement | null>(null);

const VERT = `
attribute vec2 a_position;
varying vec2 v_uv;
void main(){ v_uv = 0.5 - a_position * 0.5; gl_Position = vec4(a_position, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
varying vec2 v_uv;
uniform vec3 u_c0, u_c1, u_c2, u_c3;
uniform float u_seed, u_waveSpeed, u_waveFreqX, u_waveFreqY, u_waveAngle,
              u_waveAmplitude, u_maskSoftness, u_blendAmount, u_time;
uniform vec2 u_resolution;

mat2 Rot(float a){ float s = sin(a), c = cos(a); return mat2(c, -s, s, c); }

vec2 hash(vec2 p){
  float s = u_seed;
  vec2 k1 = vec2(2127.1 + s * 13.37, 81.17 + s * 7.31);
  vec2 k2 = vec2(1269.5 + s * 11.13, 283.37 + s * 5.79);
  p = vec2(dot(p, k1), dot(p, k2));
  return fract(sin(p) * (43758.5453 + s * 1.618));
}

float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float n = mix(
    mix(dot(-1.0 + 2.0 * hash(i), f),
        dot(-1.0 + 2.0 * hash(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0)), u.x),
    mix(dot(-1.0 + 2.0 * hash(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0)),
        dot(-1.0 + 2.0 * hash(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0)), u.x), u.y);
  return 0.5 + 0.5 * n;
}

float seedF(float b){ return b * (1.0 + 0.5 * sin(u_seed * 3.17 + b)); }

vec2 warpUV(vec2 uv){
  float t = u_time * u_waveSpeed;
  vec2 ruv = Rot(radians(u_waveAngle + sin(u_seed * 2.73) * 30.0)) * uv;
  float fx = seedF(u_waveFreqX), fy = seedF(u_waveFreqY);
  float phX = fract(sin(u_seed * 7.19) * 437.58) * 6.2832;
  float phY = fract(cos(u_seed * 3.41) * 291.37) * 6.2832;
  float a = fy * ruv.y - sin(ruv.x * fx + ruv.y - t + phX);
  a += sin(u_seed * 1.23) * 0.5 * sin(ruv.x * fx * 2.0 + ruv.y * 0.5 + t * 0.7 + phY);
  a = smoothstep(cos(a) * u_maskSoftness, sin(a) * u_maskSoftness + 3.0,
                 cos(a - fy * ruv.y) - sin(a - fx * ruv.x));
  a *= u_waveAmplitude;
  return cos(a) * uv + sin(a) * vec2(-uv.y, uv.x);
}

// мягкое круглое пятно: 1 внутри радиуса, плавно гаснет к r + soft
float blob(vec2 p, vec2 c, float r, float soft){
  return 1.0 - smoothstep(r, r + soft, length(p - c));
}

void main(){
  vec2 fragCoord = v_uv * u_resolution;
  float ratio = u_resolution.x / u_resolution.y;
  float t = u_time * u_waveSpeed;

  vec2 tuv = v_uv - 0.5;
  vec2 shift = vec2(sin(u_seed * 4.37), cos(u_seed * 5.91)) * 100.0;
  float deg = noise(vec2(t * 0.1, tuv.x * tuv.y) + shift);
  tuv.y /= ratio;
  tuv *= Rot(radians((deg - 0.5) * 720.0 + 180.0));
  tuv.y *= ratio;

  vec2 uv2 = (fragCoord * 2.0 - u_resolution) / (u_resolution.x + u_resolution.y) * 2.0;
  uv2 *= Rot(fract(sin(u_seed * 5.63) * 173.29) * 6.2832);
  vec2 warped = warpUV(uv2) * 0.5 + 0.5;
  vec2 b = mix(tuv, warped - 0.5, u_blendAmount);

  // экранные координаты с поправкой на пропорции — пятна остаются круглыми
  vec2 pb = vec2(b.x, b.y / ratio);

  float m1 = blob(pb, vec2(-0.55, 0.40), 0.45, 0.40); // светлое пятно, левый верх
  float m2 = blob(pb, vec2(0.50, 0.40), 0.50, 0.60);  // синее пятно, правый верх

  vec3 l1 = mix(u_c0, u_c2, m1);
  vec3 l2 = mix(u_c3, u_c1, m2);
  vec3 col = mix(l1, l2, smoothstep(0.4, -0.4, pb.y));
  col = mix(col, col * col + 0.5 * sqrt(col), 0.2);
  gl_FragColor = vec4(col, 1.0);
}`;


function hex(c: string): [number, number, number] {
  c = c.trim().replace("#", "");
  if (c.length === 3)
    c = c
      .split("")
      .map((x) => x + x)
      .join("");
  return [0, 2, 4].map((i) => parseInt(c.substr(i, 2), 16) / 255) as [
    number,
    number,
    number,
  ];
}

let gl: WebGLRenderingContext | null = null;
let prog: WebGLProgram | null = null;
let raf = 0;
let resizeObs: ResizeObserver | null = null;
let visObs: IntersectionObserver | null = null;
let visible = true;

function U(name: string) {
  return gl!.getUniformLocation(prog!, name);
}

function applyProps() {
  if (!gl || !prog) return;
  const cols = [...props.colors];
  while (cols.length < 4) cols.push(cols[cols.length - 1] ?? "#f0f0f0");
  ["u_c0", "u_c1", "u_c2", "u_c3"].forEach((n, i) =>
    gl!.uniform3fv(U(n), hex(cols[i] ?? "#f0f0f0")),
  );
  gl.uniform1f(U("u_seed"), props.seed);
  gl.uniform1f(U("u_waveSpeed"), props.speed);
  gl.uniform1f(U("u_waveFreqX"), props.freqX);
  gl.uniform1f(U("u_waveFreqY"), props.freqY);
  gl.uniform1f(U("u_waveAngle"), props.angle);
  gl.uniform1f(U("u_waveAmplitude"), props.amplitude);
  gl.uniform1f(U("u_maskSoftness"), props.softness);
  gl.uniform1f(U("u_blendAmount"), props.blend);
}

onMounted(() => {
  const el = canvas.value;
  if (!el) {
    console.warn("LiquidBg: canvas не найден в шаблоне");
    return;
  }
  gl = el.getContext("webgl", { antialias: false });
  if (!gl) {
    el.style.background = props.colors[1] ?? props.colors[0] ?? "#f0f0f0";
    return;
  }

  const sh = (type: number, src: string) => {
    const s = gl!.createShader(type)!;
    gl!.shaderSource(s, src);
    gl!.compileShader(s);
    if (!gl!.getShaderParameter(s, gl!.COMPILE_STATUS))
      console.error(gl!.getShaderInfoLog(s));
    return s;
  };
  prog = gl.createProgram()!;
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  gl.useProgram(prog);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  const loc = gl.getAttribLocation(prog, "a_position");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  applyProps();
  const uRes = U("u_resolution"),
    uTime = U("u_time");

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.round(el.clientWidth * dpr));
    const h = Math.max(1, Math.round(el.clientHeight * dpr));
    if (el.width !== w || el.height !== h) {
      el.width = w;
      el.height = h;
    }
    gl!.viewport(0, 0, w, h);
    gl!.uniform2f(uRes, w, h);
  };
  resizeObs = new ResizeObserver(resize);
  resizeObs.observe(el);
  resize();

  visObs = new IntersectionObserver((entries) => {
    const entry = entries[0];
    if (entry) visible = entry.isIntersecting;
  });
  visObs.observe(el);

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const start = performance.now();
  const frame = (now: number) => {
    if (visible) {
      const t = props.time ?? (reduce ? 0 : (now - start) / 1000);
      gl!.uniform1f(uTime, t);
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
    }
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
});

// параметры можно менять на лету
watch(
  () => [
    props.colors,
    props.seed,
    props.speed,
    props.freqX,
    props.freqY,
    props.angle,
    props.amplitude,
    props.softness,
    props.blend,
  ],
  applyProps,
  { deep: true },
);

// при уходе со страницы освобождаем видеокарту (важно для навигации в Nuxt)
onBeforeUnmount(() => {
  cancelAnimationFrame(raf);
  resizeObs?.disconnect();
  visObs?.disconnect();
  gl?.getExtension("WEBGL_lose_context")?.loseContext();
  gl = null;
  prog = null;
});
</script>

<style scoped>
.liquid-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  z-index: 0;
  pointer-events: none;
}
</style>
