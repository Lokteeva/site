<template>
  <section id="care" class="care">
    <UiKitHrTitleBlock
      v-reveal
      class="fade-in"
      top-text="Заботимся о том, что важно"
      title="Твоя работа"
      subtitle="— больше, чем зарплата"
    />

    <div class="care__grid">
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
  padding: 120px var(--space-xl) 0;
}

.care__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-sm);
  padding-top: 120px;
}

@media (max-width: 768px) {
  .care {
    padding: 56px var(--space-xl) 0;
  }
  .care__grid {
    grid-template-columns: 1fr;
    padding-top: 24px;
  }
}
</style>
