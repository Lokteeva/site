<template>
  <section v-for="group in groups" :key="group.title" class="vacancies-group">
    <div class="vacancies-group__header">
      <h2 class="text-h3 text-heading">
        {{ group.title }}
        <sup class="text-neo-14 text-brand">{{ group.items.length }}</sup>
      </h2>
    </div>

    <UiKitVacanciesCard
      v-for="vacancy in group.items"
      :key="vacancy.id"
      v-bind="vacancy"
    />

    <UiKitButton variant="outline" size="sm" to="#form" class="mt-24">
      Все вакансии направления · {{ group.total }}
      <svg class="svg16" aria-hidden="true">
        <use href="#icon-arrow-up" />
      </svg>
    </UiKitButton>
  </section>
</template>

<script setup lang="ts">
import { mockVacancies } from "./data";
import { groupVacancies } from "~/utils/vacancies";

definePageMeta({
  layout: "vacancies",
});

const { groups } = groupVacancies(mockVacancies, 3);
</script>

<style scoped>
.vacancies-group {
  margin-bottom: 64px;
}

.vacancies-group:last-child {
  margin-bottom: 0;
}

.vacancies-group__header {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-bottom: var(--space-md);
}

@media (max-width: 1024px) {
  .vacancies-group {
    margin-bottom: 48px;
  }
}
</style>
