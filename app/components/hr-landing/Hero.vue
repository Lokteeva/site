<script setup lang="ts">
// const images = Array.from({ length: 25 }, (_, i) => ({
const images = Array.from({ length: 16 }, (_, i) => ({
  src: `https://picsum.photos/seed/tunnel-${i}/520/680`,
  alt: `Работа ${i + 1}`,
}));
</script>

<template>
  <main class="page">
    <UiKitAnimatedBackground />

    <section class="hero">
      <h1 class="hero__title">
        Развивайся. Создавай.<br />
        Строй будущее вместе с нами
      </h1>

      <p class="hero__subtitle">
        <a href="#" class="hero__brand">Centicore Group</a> — команда ИТ-специалистов,
        которая создаёт технологические решения, реализует масштабные проекты
        и помогает бизнесу развиваться.
      </p>

      <a href="#" class="hero__cta">Познакомиться с Centicore</a>

      <div class="hero__carousel">
        <UiKitImageCarousel :images="images" :cruise="0.05" :max-bend="32" />
      </div>
    </section>
  </main>
</template>

<style scoped>
.hero {
  display: flex;
  /* max-width: 72rem; */
  margin: 0 auto;
  /* padding: var(--space-xxl) var(--space-xl) 4rem; */
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.hero__title {
  max-width: 48rem;
  font-family: var(--font-onest);
  font-size: 4rem;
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
  margin-top: -200px;
}

@media (max-width: 768px) {
  .hero__title {
    font-size: 2.5rem;
  }
}
</style>
