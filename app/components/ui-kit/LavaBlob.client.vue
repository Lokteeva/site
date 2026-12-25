<script setup lang="ts">
/**
 * LavaBlob — цельное аморфное пятно: выпускает округлые выступы и втягивает их обратно.
 * Анимированный фон на WebGL, без зависимостей. Только клиент (.client.vue).
 *
 * Заполняет ближайшего родителя с position: relative. Текст кладите рядом, а не внутрь:
 * содержимое .client-компонента не попадает в серверный HTML.
 *
 *   <section class="hero">
 *     <LavaBlob />
 *     <div class="hero__content">…</div>
 *   </section>
 */
import { ref, watch } from 'vue'

type Rgb = [number, number, number]

interface Props {
  /** цвета: [синий, основной, бледный], hex из 6 знаков */
  colors?: [string, string, string]
  /** цвет фона, в который уходят края, hex из 6 знаков */
  background?: string
  /** длительность одного цикла, с */
  duration?: number
  /** масштаб, 0.5..1.05 — если больше, пятно может дойти до края блока */
  size?: number
  /** растяжение по ширине, 1..2; на вертикальном экране почти не действует */
  width?: number
  /** разница между бледными и синими участками, 0..1.5; 0 — ровный цвет */
  tones?: number
  /** размытость края, 0.3..1.6 */
  softness?: number
  /** размах движения, 0..1.5 */
  motion?: number
  /** насыщенность, 0..1 */
  intensity?: number
  /** зерно против полос на градиенте, 0..0.05 */
  grain?: number
  /** доля разрешения холста (0.25..1): меньше — дешевле и мягче */
  resolution?: number
}

const props = withDefaults(defineProps<Props>(), {
  colors: () => ['#7389ff', '#aebcff', '#d6e0ff'],
  background: '#EFF6FF',
  duration: 8,
  size: 1.05,
  width: 1.45,
  tones: 1,
  softness: 0.8,
  motion: 1,
  intensity: 1,
  grain: 0.012,
  resolution: 0.5,
})

const canvas = ref<HTMLCanvasElement | null>(null)
const noGL = ref(false)

const VS = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`

const FS = `
precision highp float;
uniform vec2 uRes;
uniform float uPhase, uSize, uSoft, uMotion, uInt, uGrain, uWide, uTones;
uniform vec3 uC0, uC1, uC2, uBg;

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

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
// сдвиг по окружности: целое k → ровно k оборотов за цикл, поэтому цикл бесшовный
vec2 orbit(float k, float ph, float rad) { return rad * vec2(cos(uPhase * k + ph), sin(uPhase * k + ph)); }

float field = 0.0;   // сумма шаров
float tint = 0.0;    // сумма «плотности цвета» шаров

// мягкий шар: центр c, радиус r, оттенок k (0 — светлый, 1 — плотный), st — вытянутость по вертикали
void ball(vec2 p, vec2 c, float r, float k, float st) {
  vec2 d = p - c;
  d *= vec2(st, 1.0 / st);
  float g = exp(-dot(d, d) / (r * r));
  field += g;
  tint += g * k;
}

// ядро и выступы, которые ходят вокруг него с разной скоростью
void morph(vec2 p) {
  float a = uPhase, m = uMotion;
  ball(p, m * 0.03 * vec2(cos(a), sin(a)), 0.235 + 0.02 * m * sin(2.0 * a), 0.55, 1.0);
  ball(p, m * vec2(0.20 * cos(a),              0.17 * sin(a + 0.4)),        0.150 + 0.030 * m * sin(a + 1.0),       1.00, 1.0);
  ball(p, m * vec2(0.17 * cos(-a + 2.2),       0.23 * sin(-a + 2.2)),       0.125 + 0.030 * m * sin(2.0 * a + 2.0), 0.25, 1.0);
  ball(p, m * vec2(0.15 * cos(2.0 * a + 4.0),  0.20 * sin(a + 3.6)),        0.130 + 0.025 * m * cos(a),             0.75, 1.0);
  ball(p, m * vec2(0.22 * sin(a + 5.2),        0.12 * cos(2.0 * a + 1.1)),  0.105 + 0.025 * m * sin(a + 4.0),       0.05, 1.0);
}

void main() {
  float side = min(uRes.x, uRes.y);
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / side / uSize;   // меньшая сторона = 1

  // запас до краёв: пятно не касается границ блока ни в одной фазе цикла
  float land = clamp((uRes.x / side - 1.0) / 0.5, 0.0, 1.0);
  p *= mix(1.14, 1.0, land);

  // шире по горизонтали там, где есть место (на вертикальном экране — почти без растяжения)
  p.x /= mix(1.0 + 0.2 * (uWide - 1.0), uWide, land);

  // лёгкая волна, чтобы контуры не были идеальными окружностями
  p += 0.014 * uMotion * vec2(sin(p.y * 9.0 + uPhase), sin(p.x * 8.0 - uPhase + 1.7));

  morph(p);

  // карта оттенков: крупные бледные и более синие участки медленно переползают
  vec2 w = vec2(noise(p * 2.0 + orbit(1.0, 0.0, 0.5)), noise(p * 2.0 + vec2(5.2, 1.3) + orbit(1.0, 2.0, 0.5)));
  float n = noise(p * 2.6 + 1.1 * w + vec2(3.1, 7.7) + orbit(1.0, 4.0, 0.45)) - 0.5;
  float k = tint / max(field, 1e-4);
  float depth = 1.0 - exp(-0.6 * field);
  float s = 2.3 * (uTones * (0.7 * (k - 0.5) + 1.4 * n) + 0.5 * (depth - 0.55));
  float t = 0.5 + 0.5 * s / sqrt(1.0 + s * s);   // мягкое насыщение, без плоских заливок

  // край: бледные места растворяются в фоне широко, синие — короче
  float soft = uSoft * mix(1.45, 0.75, t);
  float lo = max(0.02, 0.40 - 0.32 * soft);
  float hi = 0.46 + 0.50 * soft;
  float body = smoothstep(lo, hi, field) * mix(0.6, 1.0, smoothstep(0.0, 0.6, t));

  // по всем краям блока — чистый цвет фона
  vec2 fc = gl_FragCoord.xy;
  float edge = min(min(fc.x, uRes.x - fc.x), min(fc.y, uRes.y - fc.y)) / side;
  body *= smoothstep(0.01, 0.12, edge) * uInt;

  // цвет: светлый → основной → синий
  vec3 lava = mix(uC2, uC1, smoothstep(0.05, 0.55, t));
  lava = mix(lava, uC0, smoothstep(0.45, 1.0, t));

  vec3 col = mix(uBg, lava, clamp(body, 0.0, 1.0));
  col += (hash(fc + uPhase * 37.0) - 0.5) * uGrain * smoothstep(0.0, 0.1, body);
  gl_FragColor = vec4(col, 1.0);
}`

function hexToRgb(hex: string): Rgb {
  const n = parseInt(hex.replace('#', ''), 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}

/** Запускает анимацию на холсте, возвращает функцию остановки. */
function start(el: HTMLCanvasElement): () => void {
  const gl = el.getContext('webgl', { antialias: false, alpha: false })
  if (!gl) throw new Error('WebGL недоступен')

  const prog = gl.createProgram()!
  const sources: [number, string][] = [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]
  for (const [type, code] of sources) {
    const s = gl.createShader(type)!
    gl.shaderSource(s, code)
    gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader')
    gl.attachShader(prog, s)
  }
  gl.bindAttribLocation(prog, 0, 'aPos')
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) || 'link')
  gl.useProgram(prog)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW) // один большой треугольник
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)

  const loc = (name: string) => gl.getUniformLocation(prog, name)
  const u = {
    res: loc('uRes'), phase: loc('uPhase'), size: loc('uSize'), wide: loc('uWide'), tones: loc('uTones'),
    soft: loc('uSoft'), motion: loc('uMotion'), int: loc('uInt'), grain: loc('uGrain'),
    c0: loc('uC0'), c1: loc('uC1'), c2: loc('uC2'), bg: loc('uBg'),
  }

  function resize() {
    const rect = el.getBoundingClientRect()
    const k = Math.min(window.devicePixelRatio || 1, 2) * Math.min(1, Math.max(0.25, props.resolution))
    el.width = Math.max(1, Math.round(rect.width * k))
    el.height = Math.max(1, Math.round(rect.height * k))
    gl!.viewport(0, 0, el.width, el.height)
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let raf = 0, last = 0, cycle = 0, visible = true

  function frame(now: number) {
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0
    last = now
    // cycle — доля пройденного цикла, 0..1
    if (!reduced) cycle = (cycle + dt / Math.max(1, props.duration)) % 1
    if (visible) {
      const [c0, c1, c2] = props.colors
      gl!.uniform2f(u.res, el.width, el.height)
      gl!.uniform1f(u.phase, cycle * Math.PI * 2)
      gl!.uniform1f(u.size, Math.max(0.2, props.size))
      gl!.uniform1f(u.wide, Math.max(0.5, props.width))
      gl!.uniform1f(u.tones, props.tones)
      gl!.uniform1f(u.soft, Math.min(1.6, Math.max(0.1, props.softness)))
      gl!.uniform1f(u.motion, props.motion)
      gl!.uniform1f(u.int, props.intensity)
      gl!.uniform1f(u.grain, props.grain)
      gl!.uniform3f(u.c0, ...hexToRgb(c0))
      gl!.uniform3f(u.c1, ...hexToRgb(c1))
      gl!.uniform3f(u.c2, ...hexToRgb(c2))
      gl!.uniform3f(u.bg, ...hexToRgb(props.background))
      gl!.drawArrays(gl!.TRIANGLES, 0, 3)
    }
    raf = requestAnimationFrame(frame)
  }

  const ro = new ResizeObserver(resize)
  ro.observe(el)
  const io = new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1]?.isIntersecting ?? true
  })
  io.observe(el)
  resize()
  raf = requestAnimationFrame(frame)

  return () => {
    cancelAnimationFrame(raf)
    ro.disconnect()
    io.disconnect()
    gl.getExtension('WEBGL_lose_context')?.loseContext()
  }
}

// Следим за самим холстом, а не за onMounted: при гидратации Nuxt сначала показывает
// заглушку, и в onMounted холста ещё нет.
watch(canvas, (el, _old, onCleanup) => {
  if (!el) return
  try {
    onCleanup(start(el))
  } catch (err) {
    console.error(err)
    noGL.value = true
  }
}, { flush: 'post' })
</script>

<template>
  <div
    class="lava"
    aria-hidden="true"
    :style="{ background: noGL ? `radial-gradient(closest-side, ${colors[1]}, ${background} 70%)` : background }"
  >
    <canvas v-if="!noGL" ref="canvas" class="lava__canvas" />
  </div>
</template>

<style scoped>
.lava {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}
.lava__canvas {
  display: block;
  width: 100%;
  height: 100%;
}
</style>
