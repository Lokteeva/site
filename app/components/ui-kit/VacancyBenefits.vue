<template>
  <section class="vacancy-benefits">
    <h2 class="vacancy-benefits__title">Мы предлагаем больше, чем зарплату</h2>
    <div class="vacancy-benefits__grid">
      <VacancyBenefitCard
        icon="code"
        title="ИТ-аккредитация"
        text="Работа в аккредитованной ИТ-компании со всеми льготами."
      />
      <VacancyBenefitCard
        icon="shield"
        title="ДМС"
        text="ДМС со стоматологией, спортивные программы и программа лояльности."
      />
      <VacancyBenefitCard
        icon="clock"
        title="Гибкий формат"
        text="Удаленно, гибрид или офис и гибкий начало рабочего дня."
      />
      <VacancyBenefitCard
        icon="star"
        title="Best Benefits"
        text="Корпоративная платформа со скидками, бонусами и предложениями от партнеров."
      />
      <VacancyBenefitCard
        icon="people"
        title="Реферальная программа"
        text="Денежный бонус за рекомендацию друзей и знакомых на открытые вакансии."
      />
      <VacancyBenefitCard
        icon="book"
        title="Обучение английскому"
        text="15% корп. скидка на занятия Skyeng."
      />
      <VacancyBenefitCard
        icon="lightbulb"
        title="Делиться экспертизой"
        text="Митапы, конференции, техноблог и внутренние сообщества."
      />
      <VacancyBenefitCard
        icon="chat"
        title="Комьюнити"
        text="Корпоративные мероприятия и полезные активности."
      />
    </div>
  </section>
</template>

<script setup lang="ts">
// Импортируем компонент карточки, если он вынесен отдельно, 
// или можно оставить логику внутри этого файла, если не хочется множить файлы.
// Для примера предполагаем, что он есть.
import VacancyBenefitCard from './VacancyBenefitCard.vue';
</script>

<style scoped>
.vacancy-benefits {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--grid-margin);
  margin-top: 80px;
  margin-bottom: 80px;
}

.vacancy-benefits__title {
  font-family: var(--font-somic);
  font-size: 32px;
  font-weight: 700;
  color: var(--color-text-heading);
  margin: 0 0 40px 0;
  text-align: center;
}

.vacancy-benefits__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 24px;
}

@media (min-width: 1024px) {
  .vacancy-benefits__grid {
    grid-template-columns: repeat(4, 1fr);
  }
}
</style>
