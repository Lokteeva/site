<!-- <template>
  <div
    class="tunnel"
    role="region"
    aria-label="Фотографии команды"
    @mouseenter="pause"
    @mouseleave="resume"
  >
    <div class="tunnel__stage">
      <div
        v-for="(slide, i) in slides"
        :key="slide.src"
        class="tunnel__slide"
        :class="{
          'tunnel__slide--active': i === active,
          'tunnel__slide--far': Math.abs(offset(i)) > 1,
        }"
        :style="slideStyle(i)"
      >
        <img :src="slide.src" :alt="slide.alt" loading="lazy" draggable="false" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, onBeforeUnmount } from 'vue';

const props = defineProps<{
  slides: Array<{ src: string; alt: string }>;
}>();

const active = ref(0);
const paused = ref(false);

let timer: ReturnType<typeof setInterval> | undefined;

const start = () => {
  if (timer) return;
  timer = setInterval(() => {
    active.value = (active.value + 1) % props.slides.length;
  }, 3000);
};

const stop = () => {
  clearInterval(timer);
  timer = undefined;
};

const pause = () => (paused.value = true);
const resume = () => (paused.value = false);

watch(paused, (p) => (p ? stop() : start()));
onMounted(start);
onBeforeUnmount(stop);

// Вычисляем смещение относительно активного слайда
const offset = (i: number) => {
  const n = props.slides.length;
  const raw = i - active.value;
  // Находим кратчайший путь (учитываем закольцованность)
  return raw - n * Math.round(raw / n);
};

const slideStyle = (i: number) => {
  const o = offset(i);
  const abs = Math.abs(o);

  return {
    // o — номер слайда относительно центра (может быть отрицательным)
    // o2 — квадрат смещения: именно он задаёт параболу подъёма
    '--o': o,
    '--o2': o * o,
    '--abs': abs,
    zIndex: 100 - abs,
    // Дальние слайды уходят в прозрачность и не мешают композиции
    opacity: abs > 2 ? 0 : abs === 2 ? 0.65 : 1,
  };
};
</script>

<style scoped>
.tunnel {
  position: relative;
  /* Галерея должна быть поверх фона */
  z-index: 2;
  width: 100%;
  /* Воздух сверху/снизу: дуга и тени не упираются в границы секции */
  padding: clamp(16px, 3vh, 40px) 0 clamp(28px, 5vh, 64px);
  /* Не ставим overflow: hidden — слайды должны выходить за пределы stage */
  overflow: visible;
}

.tunnel__stage {
  position: relative;
  width: 100%;
  /* Высота сцены в vh: дуга масштабируется вместе с экраном */
  height: clamp(320px, 46vh, 620px);
  /* Перспектива на родителе — объём и наклон слайдов */
  perspective: 1800px;
  perspective-origin: 50% 82%;
  transform-style: preserve-3d;
}

.tunnel__slide {
  /* Настройки дуги: шаг по X и подъём по Y */
  --spread: 96%;
  --lift: 4.2vh;

  position: absolute;
  left: 50%;
  /* Центральный слайд стоит на нижней линии сцены */
  bottom: 0;
  width: clamp(126px, 13.5vw, 216px);
  aspect-ratio: 3 / 4;
  border-radius: clamp(10px, 1vw, 18px);
  overflow: hidden;
  background: #dfe6ff;
  box-shadow: 0 18px 40px rgba(16, 24, 40, 0.18);
  transform-origin: 50% 100%;
  /* Математическая дуга:
     translateX — шаг в сторону,
     translateY — подъём по параболе (o²),
     rotateY — наклон к центру,
     scale — уменьшение к краям */
  transform: translateX(-50%)
    translateX(calc(var(--o) * var(--spread)))
    translateY(calc(var(--o2) * var(--lift) * -1))
    translateZ(calc(var(--abs) * -70px))
    rotateY(calc(var(--o) * -15deg))
    scale(calc(1.06 - var(--abs) * 0.09));
  transition:
    transform 0.75s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.75s ease,
    box-shadow 0.75s ease;
  will-change: transform, opacity;
  backface-visibility: hidden;
}

.tunnel__slide img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  user-select: none;
  -webkit-user-drag: none;
  pointer-events: none;
}

/* Затемнение боковых слайдов — глубина и акцент на центре */
.tunnel__slide::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: linear-gradient(
    180deg,
    rgba(16, 24, 40, 0) 38%,
    rgba(16, 24, 40, 0.3) 100%
  );
  opacity: calc(var(--abs) * 0.22);
  transition: opacity 0.75s ease;
  pointer-events: none;
}

.tunnel__slide--active {
  box-shadow: 0 30px 60px rgba(16, 24, 40, 0.28);
}

@media (max-width: 1024px) {
  .tunnel__slide {
    --spread: 92%;
  }
}

@media (max-width: 768px) {
  .tunnel__stage {
    height: clamp(280px, 44vh, 400px);
    perspective: 1200px;
  }

  .tunnel__slide {
    --spread: 84%;
    --lift: 3.8vh;
    width: clamp(112px, 26vw, 170px);
  }

  /* На узких экранах оставляем только центр и ближайшие слайды */
  .tunnel__slide--far {
    display: none;
  }
}

@media (max-width: 480px) {
  .tunnel__slide {
    --spread: 78%;
    width: clamp(104px, 33vw, 144px);
  }
}

/* На низких экранах уменьшаем амплитуду дуги, чтобы не задевать контент */
@media (max-height: 680px) {
  .tunnel__slide {
    --lift: 3.2vh;
  }
}

@media (prefers-reduced-motion: reduce) {
  .tunnel__slide,
  .tunnel__slide::after {
    transition: none;
  }
}
</style> -->


<script setup lang="ts">
interface Props {
  duration?: number // Скорость в секундах (чем меньше, тем быстрее)
  reverse?: boolean // Направление движения
  pauseOnHover?: boolean // Остановка при наведении
  fadeEdges?: boolean // Плавное растворение по краям
}

withDefaults(defineProps<Props>(), {
  duration: 30,
  reverse: false,
  pauseOnHover: true,
  fadeEdges: true,
})
</script>

<template>
  <div
    class="group relative flex w-full overflow-hidden select-none"
    :class="{ 'mask-edges': fadeEdges }"
  >
    <div
      class="marquee-track flex w-max shrink-0 items-center gap-6 py-4"
      :class="[
        reverse ? 'animate-marquee-reverse' : 'animate-marquee',
        pauseOnHover ? 'group-hover:[animation-play-state:paused]' : '',
      ]"
      :style="{ '--duration': `${duration}s` }"
    >
      <!-- Оригинальный набор элементов -->
      <div class="flex shrink-0 items-center gap-6">
        <slot />
      </div>

      <!-- Дубликат для бесшовного зацикливания -->
      <div class="flex shrink-0 items-center gap-6" aria-hidden="true">
        <slot />
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Растворение левого и правого краев через CSS mask */
.mask-edges {
  mask-image: linear-gradient(
    to right,
    transparent 0%,
    black 10%,
    black 90%,
    transparent 100%
  );
  -webkit-mask-image: linear-gradient(
    to right,
    transparent 0%,
    black 10%,
    black 90%,
    transparent 100%
  );
}

.marquee-track {
  will-change: transform;
}

.animate-marquee {
  animation: scroll-left var(--duration) linear infinite;
}

.animate-marquee-reverse {
  animation: scroll-right var(--duration) linear infinite;
}

/* Сдвигаем ровно на половину трека + половину gap (1.5rem / 2 = 0.75rem) */
@keyframes scroll-left {
  0% {
    transform: translate3d(0, 0, 0);
  }
  100% {
    transform: translate3d(calc(-50% - 0.75rem), 0, 0);
  }
}

@keyframes scroll-right {
  0% {
    transform: translate3d(calc(-50% - 0.75rem), 0, 0);
  }
  100% {
    transform: translate3d(0, 0, 0);
  }
}
</style>