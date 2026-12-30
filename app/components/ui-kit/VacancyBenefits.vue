<template>
  <section class="vacancy-benefits">
    <UiKitHrTitleBlock
      v-reveal
      class="fade-in"
      top-text="Условия"
      title="Мы предлагаем "
      subtitle="больше, чем зарплату"
    />

    <div class="vacancy-benefits__grid">
      <VacancyBenefitCard
        v-for="(item, i) in benefits"
        :key="item.title"
        :index="i + 1"
        :title="item.title"
        :text="item.text"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import VacancyBenefitCard from "./VacancyBenefitCard.vue";

interface Benefit {
  title: string;
  text: string;
}

const benefits: Benefit[] = [
  {
    title: "ИТ-аккредитация",
    text: "Работа в аккредитованной ИТ-компании со всеми льготами.",
  },
  {
    title: "ДМС",
    text: "ДМС со стоматологией, спортивные программы и программа лояльности.",
  },
  {
    title: "Гибкий формат",
    text: "Удаленно, гибрид или офис и гибкое начало рабочего дня.",
  },
  {
    title: "Best Benefits",
    text: "Корпоративная платформа со скидками, бонусами и предложениями от партнеров.",
  },
  {
    title: "Реферальная программа",
    text: "Денежный бонус за рекомендацию друзей и знакомых на открытые вакансии.",
  },
  {
    title: "Обучение английскому",
    text: "15% корп скидка на занятия Skyeng.",
  },
  {
    title: "Делиться экспертизой",
    text: "Митапы, конференции, техноблог и внутренние сообщества.",
  },
  {
    title: "Комьюнити",
    text: "Корпоративные мероприятия и полезные активности.",
  },
];
</script>

<style scoped>
.vacancy-benefits {
  margin-top: 80px;
}

.vacancy-benefits__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  margin-top: 48px;
}

@media (max-width: 1024px) {
  .vacancy-benefits {
    margin-top: 64px;
  }

  .vacancy-benefits__grid {
    grid-template-columns: repeat(2, 1fr);
    margin-top: 24px;
    gap: 12px;
  }
}

@media (max-width: 640px) {
  .vacancy-benefits__grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
}
</style>
