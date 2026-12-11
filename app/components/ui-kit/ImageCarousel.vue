<script setup lang="ts">
interface Props {
  duration?: number
  reverse?: boolean
  pauseOnHover?: boolean
  fadeEdges?: boolean
  curve?: boolean       // изогнутая дуга
  curveHeight?: number  // глубина прогиба, px
  curveAngle?: number   // наклон крайних карточек, deg
}

const props = withDefaults(defineProps<Props>(), {
  duration: 30,
  reverse: false,
  pauseOnHover: true,
  fadeEdges: true,
  curve: true,
  curveHeight: 40,
  curveAngle: 5,
})

const containerEl = ref<HTMLElement | null>(null)
const trackEl = ref<HTMLElement | null>(null)

let rafId = 0

function updateArc() {
  if (!containerEl.value || !trackEl.value) return

  const rect = containerEl.value.getBoundingClientRect()
  const centerX = rect.left + rect.width / 2
  const height = props.curveHeight
  const angle = props.curveAngle

  trackEl.value.querySelectorAll<HTMLElement>('.carousel__item').forEach((item) => {
    const r = item.getBoundingClientRect()
    // dx: -1 у левого края, 0 в центре, 1 у правого
    const dx = (r.left + r.width / 2 - centerX) / rect.width
    const y = height * dx * dx           // парабола: края ниже центра
    const rot = -dx * angle              // карточки разворачиваются по дуге
    item.style.transform = `translate3d(0, ${y}px, 0) rotate(${rot}deg)`
  })

  rafId = requestAnimationFrame(updateArc)
}

onMounted(() => {
  if (props.curve) rafId = requestAnimationFrame(updateArc)
})

onBeforeUnmount(() => cancelAnimationFrame(rafId))
</script>

<template>
  <div
    ref="containerEl"
    class="carousel"
    :class="{
      'carousel--masked': fadeEdges,
      'carousel--pause-hover': pauseOnHover,
    }"
  >
    <div
      ref="trackEl"
      class="carousel__track"
      :class="[reverse ? 'carousel__track--reverse' : 'carousel__track--forward']"
      :style="{ '--duration': `${duration}s` }"
    >
      <div class="carousel__item">
        <slot />
      </div>
      <div class="carousel__item" aria-hidden="true">
        <slot />
      </div>
    </div>
  </div>
</template>

<style scoped>
.carousel {
  position: relative;
  display: flex;
  width: 100%;
  overflow: hidden;
  /* запас снизу, чтобы крайние карточки с прогибом не обрезались */
  padding-bottom: 3rem;
  user-select: none;
}

.carousel--masked {
  mask-image: linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%);
  -webkit-mask-image: linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%);
}

.carousel__track {
  --gap: 1.5rem;

  display: flex;
  width: max-content;
  flex-shrink: 0;
  align-items: flex-start;
  gap: var(--gap);
  padding: 1rem 0;
  will-change: transform;
}

.carousel__item {
  display: flex;
  flex-shrink: 0;
  will-change: transform;
}

.carousel__track--forward {
  animation: scroll-left var(--duration) linear infinite;
}

.carousel__track--reverse {
  animation: scroll-right var(--duration) linear infinite;
}

.carousel--pause-hover:hover .carousel__track {
  animation-play-state: paused;
}

@keyframes scroll-left {
  0% { transform: translate3d(0, 0, 0); }
  100% { transform: translate3d(calc(-50% - 0.75rem), 0, 0); }
}

@keyframes scroll-right {
  0% { transform: translate3d(calc(-50% - 0.75rem), 0, 0); }
  100% { transform: translate3d(0, 0, 0); }
}
</style>
