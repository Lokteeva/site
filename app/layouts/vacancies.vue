<template>
  <div class="vacancies-wrapper">
    <HrLandingHeader />

    <section class="vacancies-hero">
      <div class="vacancies-hero__content">
        <h1 class="text-h1 text-heading">Вакансии</h1>
        <p class="vacancies-hero__counter text-body text-heading">
          Сейчас на сайте
          <span class="text-brand text-h4">{{ total }}</span> актуальных
          вакансий в {{ directionsCount }} направлениях
        </p>
      </div>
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
    <HrLandingForm />
    <HrLandingFooter class="vacancies-footer" />
  </div>
</template>

<script setup lang="ts">
import { mockVacancies } from "~/pages/hr/vacancies/data";
import { groupVacancies } from "~/utils/vacancies";

const { total, directionsCount } = groupVacancies(mockVacancies, 3);
</script>

<style scoped>
.vacancies-wrapper {
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 var(--grid-margin);
}

.vacancies-hero {
  position: relative;
  margin: 120px 0 32px;
  padding: 0;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-xl);
}

.vacancies-hero__content {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  text-align: left;
}

.vacancies-hero__counter {
  margin-top: var(--space-sm);
}

.vacancies-hero__smile {
  width: 15%;
  flex-shrink: 0;
  align-self: flex-end;
  animation: spin 12s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.vacancies-layout {
  display: flex;
  align-items: flex-start;
  gap: var(--space-l);
  margin: 0;
}

.vacancies-layout__content {
  flex: 1;
  min-width: 0;
  /* padding-bottom: var(--space-xl); */
}

.vacancies-footer {
  margin-top: var(--space-x);
  margin-left: calc(-1 * var(--grid-margin));
  margin-right: calc(-1 * var(--grid-margin));
}
</style>
