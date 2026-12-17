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
</style>
