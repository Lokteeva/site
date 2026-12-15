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
    /** макс. размытие фото у края экрана, px */
    edgeBlur?: number;
  }>(),
  { cruise: 0.05, maxBend: 32, edgeBlur: 3 },
);

const rootEl = ref<HTMLElement | null>(null);
const tunnelEl = ref<HTMLElement | null>(null);

const PERSPECTIVE = 750; // должно совпадать с perspective в CSS
const BLUR_LEVELS = 16; // квантование: перерисовка только при смене ступени

// шаг и радиус подбираются из количества картинок
const step = computed(() => 360 / Math.max(props.images.length, 1));
const radius = computed(() =>
  Math.max(500, Math.round((props.images.length * 280) / (2 * Math.PI))),
);

const paused = ref(false);

let angle = 0; // текущий угол — им крутится туннель
let targetAngle = 0; // куда целится курсор при драге
let velocity = 0; // сглаженная скорость — питает lean/bend/blur
let rawVelocity = 0; // мгновенная скорость драга — для инерции после отпускания
let effectiveCruise = props.cruise;
let dragging = false;
let lastX = 0;
let lastT = 0;
let raf = 0;

function wrapDeg(v: number) {
  return ((((v + 180) % 360) + 360) % 360) - 180;
}

function smoothstep(a: number, b: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

function tick() {
  if (dragging) {
    // угол догоняет курсор — движение упругое, без рывков
    angle += (targetAngle - angle) * 0.22;
    // сглаженная скорость питает lean/bend/blur
    velocity += (rawVelocity - velocity) * 0.15;
  } else {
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

    // --- размытие фото у края экрана --------------------------------------
    const halfW = (rootEl.value?.clientWidth ?? 1200) / 2;
    const r = radius.value;
    const speedAbs = Math.min(Math.abs(velocity), 1.5);

    for (let i = 0; i < props.images.length; i++) {
      const img = (el.children[i] as HTMLElement | undefined)?.querySelector(
        "img",
      );
      if (!img) continue;

      // угол карточки относительно направления взгляда камеры
      const theta = wrapDeg(i * step.value + angle);
      const rad = (theta * Math.PI) / 180;

      // проекция центра карточки на экран: x = r·sinθ, масштаб = P / (P − z)
      const z = -r * Math.cos(rad) + 0.2 * r;
      const scale = PERSPECTIVE / Math.max(PERSPECTIVE - z, 1);
      const screenX = Math.abs(r * Math.sin(rad) * scale);
      const u = Math.min(1, screenX / halfW); // 0 — центр экрана, 1 — самый край

      // размытие: 0 в центре, плавно растёт к краю; на скорости — чуть сильнее
      const edge = smoothstep(0.75, 1.0, u);
      const amount = Math.min(1, edge + speedAbs * 0.08 * edge * edge);
      const level = Math.round(amount * (BLUR_LEVELS - 1));
      const blur = ((level / (BLUR_LEVELS - 1)) * props.edgeBlur).toFixed(1);

      img.style.filter = level > 0 ? `blur(${blur}px)` : "";
    }
  }
  raf = requestAnimationFrame(tick);
}

function onDown(e: PointerEvent) {
  dragging = true;
  lastX = e.clientX;
  lastT = performance.now();
  rawVelocity = 0;
  rootEl.value?.setPointerCapture(e.pointerId);
}

function onMove(e: PointerEvent) {
  if (!dragging) return;
  const now = performance.now();
  const dt = Math.max(now - lastT, 1);
  const dx = e.clientX - lastX;
  targetAngle += dx * 0.18; // пишем только в цель, не в реальный угол
  rawVelocity = dx * 0.18 * (16 / dt); // скорость в deg/кадр — ею же питается «загиб»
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
  height: 50svh;
  width: 100%;
  overflow: hidden;
  background: transparent;
  cursor: grab;
  user-select: none;
  touch-action: pan-y;
  perspective: 750px; /* перспектива — держать равной PERSPECTIVE в скрипте */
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
  overflow: hidden; /* размытие не выходит за карточку */
  backface-visibility: hidden; /* дальнюю половину кольца не рисуем */
  will-change: transform;
  transform: rotateY(calc(var(--i) * var(--step) + var(--lean, 0deg)))
    translateZ(calc(-1 * var(--r, 1100px))) rotateX(var(--bend, 0deg));
  box-shadow: 0 20px 30px rgb(0 0 0 / 0.15);
}
.card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
  transform: scale(1.06); /* размытые края прячутся под обрез карточки */
  transition: filter 0.25s ease-out;
  will-change: filter;
}
</style>
