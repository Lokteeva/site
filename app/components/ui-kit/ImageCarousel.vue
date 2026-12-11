<script setup lang="ts">
export interface TunnelImage {
  src: string;
  alt?: string;
}

const props = withDefaults(
  defineProps<{
    images: TunnelImage[];
    cruise?: number; // базовая скорость «круиза», градусов за кадр
    maxBend?: number; // предел «загиба» карточек на скорости, deg
  }>(),
  { cruise: 0.05, maxBend: 32 },
);

const rootEl = ref<HTMLElement | null>(null);
const tunnelEl = ref<HTMLElement | null>(null);

// шаг между карточками и радиус туннеля подбираются из количества картинок
// const step = computed(() => 360 / Math.max(props.images.length, 1))
// const radius = computed(() =>
//   Math.max(900, Math.round((props.images.length * 280) / (2 * Math.PI))),
// )
// шаг и радиус подбираются из количества картинок
const step = computed(() => 360 / Math.max(props.images.length, 1));
const radius = computed(() =>
  // 420 — примерный «шаг» карточки (ширина 360 + зазор), чтобы соседки не налезали
  Math.max(500, Math.round((props.images.length * 280) / (2 * Math.PI))),
);

const paused = ref(false);

let angle = 0;
let velocity = 0;
let effectiveCruise = props.cruise;
let dragging = false;
let lastX = 0;
let lastT = 0;
let raf = 0;

function tick() {
  if (!dragging) {
    // после отпускания скорость плавно возвращается к круизу (или к нулю на паузе)
    const target = paused.value ? 0 : effectiveCruise;
    velocity += (target - velocity) * 0.06;
    angle += velocity;
  }

  const el = tunnelEl.value;
  if (el) {
    // «загиб» к зрителю и доворот по ходу движения — пропорционально скорости
    const bend = Math.min(Math.abs(velocity) * 3, props.maxBend);
    const lean = Math.max(-25, Math.min(25, velocity * 20));
    el.style.setProperty("--angle", `${angle}deg`);
    el.style.setProperty("--lean", `${lean}deg`);
    el.style.setProperty("--bend", `${-bend}deg`);
  }
  raf = requestAnimationFrame(tick);
}

function onDown(e: PointerEvent) {
  dragging = true;
  lastX = e.clientX;
  lastT = performance.now();
  rootEl.value?.setPointerCapture(e.pointerId);
}

function onMove(e: PointerEvent) {
  if (!dragging) return;
  const now = performance.now();
  const dt = Math.max(now - lastT, 1);
  const dx = e.clientX - lastX;
  angle += dx * 0.18;
  velocity = dx * 0.18 * (16 / dt); // скорость в deg/кадр — ею же питается «загиб»
  lastX = e.clientX;
  lastT = now;
}

function onUp() {
  dragging = false;
}

function onWheel(e: WheelEvent) {
  // тачпад шлёт deltaX при горизонтальном скролле, мышь — только deltaY
  const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
  velocity += d * 0.02;
}

function onKey(e: KeyboardEvent) {
  if (e.key === "ArrowRight") velocity += 0.6;
  else if (e.key === "ArrowLeft") velocity -= 0.6;
}

onMounted(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    effectiveCruise = 0; // авто-движение отключено, драг работает
  }
  raf = requestAnimationFrame(tick);
  window.addEventListener("keydown", onKey);
});

onBeforeUnmount(() => {
  cancelAnimationFrame(raf);
  window.removeEventListener("keydown", onKey);
});
</script>

<template>
  <section
    ref="rootEl"
    class="tunnel-hero"
    @pointerdown="onDown"
    @pointermove="onMove"
    @pointerup="onUp"
    @pointercancel="onUp"
    @wheel="onWheel"
  >
    <div
      ref="tunnelEl"
      class="tunnel"
      :style="{ '--r': `${radius}px`, '--step': `${step}deg` }"
    >
      <div
        v-for="(img, i) in images"
        :key="i"
        class="card"
        :style="{ '--i': i }"
      >
        <img
          :src="img.src"
          :alt="img.alt ?? ''"
          draggable="false"
          loading="lazy"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.tunnel-hero {
  position: relative;
  height: 50svh; /* 20 */
  width: 100%;
  overflow: hidden;
  background: transparent;
  cursor: grab;
  user-select: none;
  touch-action: pan-y;
  perspective: 750px; /* перспектива */
  perspective-origin: 50% 50%;
}

.tunnel-hero:active {
  cursor: grabbing;
}

.tunnel {
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
  /* кольцо картинок отодвинуто вглубь: получаем туннель, уходящий вдаль */
  transform: translateZ(calc(0.2 * var(--r, 5000px)))
    rotateY(var(--angle, 90deg));
}

.card {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 260px;
  height: 340px;
  margin: -170px 0 0 -130px;
  border-radius: 14px;
  overflow: hidden;
  backface-visibility: hidden; /* дальнюю половину кольца не рисуем */
  will-change: transform;
  transform: rotateY(calc(var(--i) * var(--step) + var(--lean, 0deg)))
    translateZ(calc(-1 * var(--r, 1100px))) rotateX(var(--bend, 0deg));
  box-shadow: 0 20px 60px rgb(0 0 0 / 0.35);
}
.card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
}
</style>
