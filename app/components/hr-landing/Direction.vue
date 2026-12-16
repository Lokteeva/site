<template>
  <section id="directions" class="directions mt-120">
    <UiKitHrTitleBlock
      v-reveal
      class="fade-in"
      top-text="Направления"
      title="Выберите своё направление "
      subtitle="и присоединяйтесь к команде"
    />

    <div class="directions__grid mt-120">
      <!-- Верхний ряд: 1 + 1 + 2 -->
      <UiKitHrCard
        v-reveal
        class="fade-in"
        title="Разработка"
        tone="white"
        :tags="[
          'Frontend',
          'Backend',
          'Mobile',
          'Fullstack',
          'Тестирование',
          'QA',
          'Java',
          'Python',
          'React',
        ]"
        image="/image/hr/1.png"
      />

      <UiKitHrCard
        v-reveal
        class="fade-in"
        :style="{ '--reveal-delay': '100ms' }"
        title="Дизайн"
        tone="orange"
        :tags="['1С', 'ERP', 'BigData', 'CRM', 'Логистические системы', 'BPM']"
        image="/image/hr/2.png"
      />

      <UiKitHrCard
        v-reveal
        class="fade-in"
        :style="{ '--reveal-delay': '200ms' }"
        title="Управление проектами"
        tone="brand"
        arrow-badge
        wide
        :tags="['CJM', 'Jira', 'Управление командой', 'Менеджмент']"
        image="/image/hr/3.png"
      />

      <!-- Нижний ряд: 2 + 1 + 1 -->
      <UiKitHrCard
        v-reveal
        class="fade-in"
        title="DevOps и инфраструктура"
        tone="brand"
        wide
        :tags="[
          'DevSecOps',
          'SOC',
          'Сетевая безопасность',
          'Инфраструктурная безопасность',
        ]"
        image="/image/hr/4.png"
      />

      <UiKitHrCard
        v-reveal
        class="fade-in"
        :style="{ '--reveal-delay': '100ms' }"
        title="Аналитика"
        tone="graphite"
        :tags="['Системный анализ', 'BI-аналитика', 'Бизнес-анализ']"
        image="/image/hr/5.png"
      />

      <UiKitHrCard
        v-reveal
        class="fade-in"
        :style="{ '--reveal-delay': '200ms' }"
        title="Тестирование"
        tone="white"
        :tags="['Сетевые технологии', 'Телефония', 'Колл-центры', 'MES SCADA']"
        image="/image/hr/7.png"
      />
    </div>
  </section>
</template>

<style scoped>
.directions {
  max-width: 1440px;
  margin-inline: auto;
  padding: 0 var(--space-xl);
}

.directions__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-sm);
}

@media (max-width: 768px) {
  .directions__grid {
    grid-template-columns: 1fr;
  }
}
</style>
