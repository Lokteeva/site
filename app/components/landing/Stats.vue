<template>
  <section id="stats" class="landing-section mt-64">
      <div class="stats__grid">
        <div
          v-for="(stat, index) in stats"
          :key="stat.label"
          v-reveal
          class="stats__card fade-in"
          :style="{ '--reveal-delay': `${index * 100}ms` }"
        >
          <div class="typo-display-md text-brand">
            {{ stat.value }}
          </div>
          <div class="text-caption text-body-subtle stats__label">
            {{ stat.label }}
          </div>
        </div>
      </div>
  </section>
</template>

<script setup lang="ts">
const stats = [
  {
    value: "2013",
    label: "Год основания с большим опытом разработки и внедрения",
  },
  {
    value: "500+",
    label: "Успешно реализованных проектов и приносящих прибыль клиентам",
  },
  {
    value: "50+",
    label: "Крупных клиентов на постоянной основе сотрудничества",
  },
  {
    value: "4",
    label: "Всесторонний подход развитию по 4-м ключевым направлениям бизнеса",
  },
];
</script>

<style scoped>
.stats__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}

.stats__card {
  text-align: left;
}

.stats__label {
  margin-top: var(--space-xs);
  max-width: 260px;
}

@media (max-width: 1024px) {
  .stats__grid {
    grid-template-columns: repeat(2, 1fr);
    gap: var(--space-md) var(--space-sm);
  }
}

@media (max-width: 420px) {
  .stats__grid {
    grid-template-columns: 1fr;
  }

  .stats__value {
    font-size: 44px; /* NEOPIXEL 56px на узком экране крупновата */
  }
}
</style>
