<template>
    <HrLandingHeader />
  <div class="vacancy-page">
    <!-- Левая часть: Контент -->
    <main class="vacancy-page__main">
      <UiKitVacancyCard />
      <UiKitVacancyBenefits />
    </main>

    <!-- Правая часть: Сайдбар -->
    <UiKitVacancySidebar class="vacancy-page__sidebar" />
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.vacancy-page {
  display: flex;
  gap: 48px;
  padding: 140px var(--grid-margin) 0;
  max-width: 1440px;
  margin: 0 auto;
}

.vacancy-page__main {
  flex: 1;
  min-width: 0; /* Важно для обрезки контента в узких колонках */
}

.vacancy-page__sidebar {
  width: 320px;
  flex-shrink: 0;
}

@media (max-width: 1024px) {
  .vacancy-page {
    flex-direction: column;
    padding: 32px var(--grid-margin);
    gap: 32px;
  }

  .vacancy-page__sidebar {
    width: 100%;
  }
}
</style>
