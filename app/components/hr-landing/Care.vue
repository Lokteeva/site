<template>
  <section id="care" class="care mt-120">
    <UiKitHrTitleBlock
      v-reveal
      class="fade-in"
      top-text="Заботимся о том, что важно"
      title="Твоя работа"
      subtitle="— больше, чем зарплата"
    />

    <div class="care__grid mt-120">
      <UiKitHrCard
        v-reveal
        class="fade-in"
        title="Комфорт и гибкость"
        tone="graphite"
        wide
        :arrow="false"
        :tags="[
          'Удалённый формат',
          'Гибридный формат',
          'Гибкое начало рабочего дня',
        ]"
        image="/image/hr/8.png"
      />

      <UiKitHrCard
        v-reveal
        class="fade-in"
        :style="{ '--reveal-delay': '100ms' }"
        title="Здоровье и благополучие"
        tone="orange"
        wide
        :arrow="false"
        :tags="['ДМС', 'Спортивные программы', 'Программа лояльности']"
        image="/image/hr/6.png"
      />

      <UiKitHrCard
        v-reveal
        class="fade-in"
        :style="{ '--reveal-delay': '200ms' }"
        title="Признание и мотивация"
        tone="white"
        wide
        :arrow="false"
        :tags="[
          'Система поощрений',
          'Внутренняя валюта',
          'Магазин корпоративного мерча',
        ]"
        image="/image/hr/9.png"
      />

      <UiKitHrCard
        v-reveal
        class="fade-in"
        :style="{ '--reveal-delay': '300ms' }"
        title="Комьюнити и общение"
        tone="brand"
        wide
        :arrow="false"
        :tags="['Корпоративные мероприятия', 'Командные активности']"
        image="/image/hr/10.png"
      />
    </div>
  </section>
</template>

<style scoped>
.care {
  max-width: 1440px;
  margin-inline: auto;
  padding: 0 var(--space-xl);
}

.care__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-sm);
}

@media (max-width: 768px) {
  .care__grid {
    grid-template-columns: 1fr;
  }
}
</style>
