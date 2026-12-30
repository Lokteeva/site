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
      <UiKitVacanciesFilters v-model="filterModel" @search="onSearch" />
      <main class="vacancies-layout__content">
        <NuxtPage />
      </main>
    </div>

    <HrLandingForm class="margin-top-56" />
  </div>
  <HrLandingFooter class="margin-top-56" />
</template>

<script setup lang="ts">
import { mockVacancies } from "~/pages/hr/vacancies/data";
import { groupVacancies } from "~/utils/vacancies";

const { total, directionsCount } = groupVacancies(mockVacancies, 3);

const filterModel = ref<Record<string, string | null>>({});
const onSearch = (value: string) => {
  /* фильтрация списка */
};
</script>

<style scoped>
.vacancies-wrapper {
  max-width: 1440px;
  padding: 0 var(--space-xl) ;
  margin: 0 auto;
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
}

@media (max-width: 1024px) {
  .margin-top-56 {
    margin-top: 56px;
  }

  .vacancies-hero {
    margin: 90px 0 0;
  }

  .vacancies-hero__smile {
    width: 25%;
  }
}

@media (max-width: 900px) {
  .vacancies-layout {
    flex-direction: column;
    gap: 40px;
  }
}
</style>
