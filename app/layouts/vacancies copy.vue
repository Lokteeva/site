<template>
  <div>
    <LandingHeader />

    <section class="vacancies-hero">
      <h1 class="text-h1 text-heading">Вакансии</h1>
      <p class="vacancies-hero__counter">
        Сейчас на сайте
        <span class="vacancies-hero__count">{{ total }}</span> актуальных
        вакансий в {{ directionsCount }} направлениях
      </p>
      <svg class="vacancies-hero__smile" aria-hidden="true">
        <use href="#icon-mark-4" />
      </svg>
    </section>

    <div class="vacancies-layout">
      <UiKitVacanciesFilters />
      <main class="vacancies-layout__content">
        <NuxtPage />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { mockVacancies } from "~/pages/hr/vacancies/data";
import { groupVacancies } from "~/utils/vacancies";

const { total, directionsCount } = groupVacancies(mockVacancies, 3);
</script>

<style scoped>
.vacancies-hero {
  position: relative;
  margin: var(--space-x) var(--grid-margin) var(--space-xl);
  padding-top: 50px;
  border-radius: 0 0 var(--radius-xxxl) var(--radius-xxxl);
}

.vacancies-layout {
  display: flex;
  align-items: flex-start;
  gap: var(--space-xxl);
  margin: 0 var(--grid-margin);
}

.vacancies-layout__content {
  flex: 1;
  min-width: 0;
  padding-bottom: var(--space-xl);
}
</style>

