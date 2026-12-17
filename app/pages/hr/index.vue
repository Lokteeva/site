<!-- <template>
  <div class="landing">
    <HrLandingHero />
    <HrLandingAbout />
    <HrLandingPrinciples />
    <HrLandingDirection />
    <HrLandingCare />
    <HrLandingWhyUs />
    <HrLandingOutsideOfWork />
    <HrLandingTeam />
    <HrLandingVacancies />
    <HrLandingForm />
    <HrLandingYourDevelopment />
    <HrLandingFooter />
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.landing {
  /* Сетка: край — минимум 50px, 4 равные колонки, край — минимум 50px */
  --grid-margin: var(--space-xl); /* 50px десктоп, 20px мобильные */
  --grid-cols: 4;
  --landing-max-width: 1440px; /* общая ширина макета вместе с краями */

  position: relative;
  min-height: 100vh;
  max-width: var(--landing-max-width);
  margin: 0 auto;
  display: grid;
  grid-template-columns:
    var(--grid-margin)
    repeat(var(--grid-cols), minmax(0, 1fr))
    var(--grid-margin);
}

/* Все секции растягиваются на всю сетку по горизонтали */
.landing > :deep(*) {
  grid-column: 1 / -1;
  position: relative;
}

@media (max-width: 1024px) {
  .landing {
    --grid-cols: 3;
  }
}
</style> -->

<template>
  <div class="landing">
    <HrLandingHero />
    <HrLandingAbout />
    <HrLandingPrinciples />
    <HrLandingDirection />
    <HrLandingCare />
    <HrLandingWhyUs />
    <HrLandingOutsideOfWork />
    <HrLandingTeam />
    <HrLandingVacancies />
    <HrLandingForm />
    <HrLandingYourDevelopment />
    <HrLandingFooter />
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.landing {
  /* Сетка: край — минимум 50px, 4 равные колонки, край — минимум 50px */
  --grid-margin: var(--space-xl); /* 50px десктоп, 20px мобильные */
  --grid-cols: 4;
  --grid-line: rgba(16, 24, 40, 0.2); /* цвет вертикальных линий */
  --landing-max-width: 1440px; /* общая ширина макета вместе с краями */

  position: relative;
  min-height: 100vh;
  max-width: var(--landing-max-width);
  margin: 0 auto;
  display: grid;
  grid-template-columns:
    var(--grid-margin)
    repeat(var(--grid-cols), minmax(0, 1fr))
    var(--grid-margin);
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
  /* z-index: 1; */
}

@media (max-width: 1024px) {
  .landing {
    --grid-cols: 3;
  }
}
</style>
