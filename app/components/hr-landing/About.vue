<template>
  <section id="about" class="about">
    <UiKitHrTitleBlock
      top-text="О нас"
      title="Мы больше,"
      subtitle="чем просто команда"
      icon="icon-mark-6"
      icon-second="icon-mark-6.1"
      animation="rotate"
      button-text="Наша компания"
      button-href="/about"
    />

    <!-- Видео: постер + убегающая кнопка play -->
    <div
      ref="videoBoxEl"
      class="video mt-64"
      :class="{ 'is-playing': playing }"
      @mousemove="onMove"
      @mouseleave="onLeave"
      @click="start"
    >
      <!-- Само видео: появляется после первого клика -->
      <video
        v-if="playing"
        ref="videoEl"
        class="video__player"
        :src="videoSrc"
        autoplay
        controls
        playsinline
        preload="auto"
      />

      <!-- Постер с кнопкой до запуска -->
      <template v-else>
        <img
          :src="poster"
          alt="Видео о компании"
          class="video__poster"
          loading="lazy"
        />
        <div class="video__shade" />

        <button
          type="button"
          class="video__play"
          :style="playStyle"
          aria-label="Смотреть видео"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9.5 7.5v9l7-4.5z" />
          </svg>
        </button>
      </template>
    </div>

    <UiKitStats
      :stats="[
        { value: '13+', label: 'Лет на рынке' },
        { value: '1000+', label: 'ИТ-специалистов' },
        { value: '500+', label: 'Реализованных проектов' },
        { value: '4', label: 'Место на Хабр.карьера' },
      ]"
    />
  </section>
</template>

<script setup lang="ts">
/** Придёт с бэка: прямая ссылка на mp4/webm */
const videoSrc = ref(
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4", // тестовое видео для вёрстки
);
const poster = "/image/bg/video.jpg";

const playing = ref(false);
const videoEl = ref<HTMLVideoElement | null>(null);

const videoBoxEl = ref<HTMLElement | null>(null);
const offset = ref({ x: 0, y: 0 });

const playStyle = computed(() => ({
  transform: `translate(calc(-50% + ${offset.value.x}px), calc(-50% + ${offset.value.y}px))`,
}));

const DODGE_RADIUS = 120; // радиус «зоны испуга» вокруг кнопки, px
const DODGE_MAX = 50; // максимум убегания, px — меньше, тем проще попасть

function onMove(e: MouseEvent) {
  const box = videoBoxEl.value;
  if (!box || playing.value) return;

  // центр кнопки в покое — центр блока
  const rect = box.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;

  const dx = cx - e.clientX;
  const dy = cy - e.clientY;
  const dist = Math.hypot(dx, dy);

  if (dist > 0 && dist < DODGE_RADIUS) {
    // уводим кнопку от курсора, но максимум на DODGE_MAX — кликабельность сохраняется
    const f = ((DODGE_RADIUS - dist) / DODGE_RADIUS) * DODGE_MAX;
    offset.value = { x: (dx / dist) * f, y: (dy / dist) * f };
  } else {
    offset.value = { x: 0, y: 0 };
  }
}

function onLeave() {
  offset.value = { x: 0, y: 0 };
}

function start() {
  if (!playing.value) playing.value = true;
}

onBeforeUnmount(() => {
  videoEl.value?.pause(); // страховка, если видео играет и компонент размонтируется
});
</script>

<style scoped>
.about {
  padding: 0 var(--space-xl);
}

/* ---------- Видео ---------- */
.video {
  position: relative;
  width: 100%;
  aspect-ratio: 2 / 1;
  border-radius: 25px;
  overflow: hidden;
  cursor: pointer;
  background: var(--color-gray-900);
}

.video.is-playing {
  cursor: default;
}

.video__poster {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* затемнение поверх постера, как в макете */
.video__shade {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgb(28 60 150 / 0.55),
    rgb(20 30 90 / 0.55)
  );
  pointer-events: none;
}

/* круглая кнопка play по центру; transform-центровка в стилях, смещение из JS */
.video__play {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 76px;
  height: 76px;
  border: 0;
  border-radius: 50%;
  background: var(--color-bg-white);
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: transform 0.18s ease-out;
  will-change: transform;
}

.video__play svg {
  width: 70px;
  height: 70px;
  fill: var(--color-gray-900);
  margin-left: 3px; /* визуальная центровка треугольника */
}

.video__play:hover {
  box-shadow: 0 8px 24px rgb(16 24 40 / 0.18);
}

.video__player {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

@media (max-width: 1024px) {
  .video {
    aspect-ratio: 4 / 3;
  }

  .video__play {
    width: 56px;
    height: 56px;
  }

  .video__play svg {
    width: 40px;
    height: 40px;
  }
}
</style>
