<script setup lang="ts">
const images = Array.from({ length: 16 }, (_, i) => ({
  src: `/image/hr-main/${i + 1}.jpg`,
  alt: `Работа ${i + 1}`,
}));

const bgEl = ref<HTMLElement | null>(null);
const carouselEl = ref<HTMLElement | null>(null);
const heroEl = ref<HTMLElement | null>(null);

let carResizeObs: ResizeObserver | null = null;

function syncBgHeight() {
  const bg = bgEl.value;
  const car = carouselEl.value;
  if (!bg || !car) return;

  const page = bg.offsetParent;
  if (!(page instanceof HTMLElement)) return;

  const carRect = car.getBoundingClientRect();
  const pageRect = page.getBoundingClientRect();
  bg.style.height = `${carRect.top - pageRect.top + carRect.height / 2}px`;
}

onMounted(() => {
  syncBgHeight();
  carResizeObs = new ResizeObserver(syncBgHeight);
  if (carouselEl.value) carResizeObs.observe(carouselEl.value);
  if (heroEl.value) carResizeObs.observe(heroEl.value);

  window.addEventListener("resize", syncBgHeight);
  window.addEventListener("load", syncBgHeight);
  document.fonts?.ready.then(syncBgHeight);
});

onBeforeUnmount(() => {
  carResizeObs?.disconnect();
  window.removeEventListener("resize", syncBgHeight);
  window.removeEventListener("load", syncBgHeight);
});
</script>

<template>
  <main id="hero" class="page">
    <div ref="bgEl" class="page__bg">
      <UiKitLiquidBg />
    </div>
    <HrLandingHeader />

    <section ref="heroEl" class="hero">
      <h1 class="hero__title">
        Развивайся. Создавай.<br />
        Строй будущее вместе с нами
      </h1>

      <p class="hero__subtitle">
        <a href="#" class="hero__brand">Centicore Group</a> — команда
        ИТ-специалистов, которая создаёт технологические решения, реализует
        масштабные проекты и помогает бизнесу развиваться.
      </p>

      <a href="#" class="hero__cta">Познакомиться с Centicore</a>

      <div ref="carouselEl" class="hero__carousel">
        <UiKitImageCarousel :images="images" />
      </div>
    </section>
  </main>
</template>

<style scoped>
.page {
  position: relative;
}

.page__bg {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100vw;
  pointer-events: none;

  /* мягкое затухание фона к нижней границе */
  mask-image: linear-gradient(to bottom, #000 80%, transparent 100%);
  -webkit-mask-image: linear-gradient(to bottom, #000 80%, transparent 100%);
}

.hero {
  display: flex;
  margin: 0 auto;
  flex-direction: column;
  align-items: center;
  text-align: center;
  position: relative;
  z-index: 1;
  padding-top: 128px;
}

.hero__title {
  max-width: 48rem;
  font-family: var(--font-onest);
  font-size: 4rem;
  font-color: var(--color-gray-900);
  font-weight: 700;
  letter-spacing: 0;
  line-height: 120%;
  color: var(--color-gray-900);
}

.hero__subtitle {
  margin-top: var(--space-md);
  max-width: 36rem;
  font-family: var(--font-onest);
  font-size: 1.125rem;
  font-weight: 600;
  line-height: 1.6;
  color: var(--color-gray-900);
}

.hero__brand {
  color: var(--color-bg-brand);
  transition: opacity 0.15s;
}
.hero__brand:hover {
  opacity: 0.8;
}

.hero__cta {
  margin-top: var(--space-md);
  padding: 12px 24px;
  border-radius: var(--radius-pill);
  background: var(--color-gray-900);
  color: var(--color-bg-white);
  font-family: var(--font-onest);
  font-size: 14px;
  font-weight: 500;
  transition: opacity 0.15s;
}
.hero__cta:hover {
  opacity: 0.85;
}

.hero__carousel {
  width: 100dvw;
}

@media (max-width: 1024px) {
  .hero__title {
    font-size: 2.5rem;
    padding-top: 50px;
  }
}

@media (min-width: 1800px) {
  .hero__title {
    padding: 150px 0 100px;
    max-width: 100rem;
  }
    .hero__subtitle {
    max-width: 60rem;
    padding-bottom: 20px;
  }
}
</style>
