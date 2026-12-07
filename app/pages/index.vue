<template>
  <div class="landing">
    <LandingHeader />
    <LandingMain />
    <LandingAbout />
    <LandingStats />
    <LandingPartners />
    <LandingSolutions />
    <LandingAdvantages />
    <LandingCases />
    <LandingPriorities />
    <LandingCareer />
    <LandingPress />
    <LandingFooter />
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.landing {
  /* Сетка: край — 50px, 4 равные колонки, край — 50px */
  --grid-margin: var(--space-xl); /* 50px десктоп, 20px мобильные */
  --grid-cols: 4;
  --grid-line: rgba(16, 24, 40, 0.2); /* цвет вертикальных линий */

  position: relative;
  min-height: 100vh;
  display: grid;
  grid-template-columns:
    var(--grid-margin)
    repeat(var(--grid-cols), minmax(0, 1fr))
    var(--grid-margin);
  gap: 120px 0;
}

/* Все секции растягиваются на всю сетку по горизонтали */
.landing > :deep(*) {
  grid-column: 1 / -1;
}

/* Вертикальные линии разметки: 5 линий (края 4 колонок) на всю высоту страницы */
.landing::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  background-image: linear-gradient(
    to right,
    var(--grid-line) 1px,
    transparent 1px
  );
  background-size: calc((100% - 2 * var(--grid-margin)) / var(--grid-cols)) 100%;
  background-position: var(--grid-margin) 0;
  background-repeat: repeat-x;
}

/* Секции и футер должны быть выше линий */
.landing > :deep(*) {
  position: relative;
  z-index: 1;
}

@media (max-width: 393px) {
  .landing {
    --grid-cols: 3;
    gap: 60px 0;
  }
}
</style>
