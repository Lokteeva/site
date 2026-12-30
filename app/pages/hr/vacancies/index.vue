<template>
  <template v-for="(group, gi) in groups" :key="group.title">
    <section class="vacancies-group">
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

      <UiKitButton
        variant="outline"
        size="sm"
        to="#form"
        class="vacancies-group__all-btn mt-24"
      >
        Все вакансии направления · {{ group.total }}
        <svg class="svg16" aria-hidden="true">
          <use href="#icon-arrow-up" />
        </svg>
      </UiKitButton>
    </section>

  <!-- тут промо после второй группы вакансий -->
    <UiKitVacanciesPromo v-if="gi === 1" class="vacancies-groups__promo" />
  </template>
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

.vacancies-group:last-of-type {
  margin-bottom: 0;
}

.vacancies-group__header {
  margin-bottom: var(--space-md);
}

.vacancies-groups__promo {
  display: none;
}

@media (max-width: 900px) {
  .vacancies-group {
    margin-bottom: 48px;
  }

  .vacancies-groups__promo {
    display: block;
    margin: 48px 0;
  }

  .vacancies-group__all-btn {
    width: 100%;
  }
}
</style>
