<template>
  <section id="stats" class="landing-section">
    <div class="landing-section__inner">
      <div class="stats__grid">
        <div
          v-for="(stat, index) in stats"
          :key="stat.label"
          v-reveal
          class="stats__card fade-in"
          :style="{ '--reveal-delay': `${index * 100}ms` }"
        >
          <div class="typo-display-md text-brand stats__value">
            {{ stat.value }}
          </div>
          <div class="text-caption text-body-subtle stats__label">
            {{ stat.label }}
          </div>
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
.landing-section__inner {
  max-width: 1440px;
  margin: 0 auto;
  padding: var(--space-xl) var(--space-xl);
}

.stats__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-lg);
}

.stats__card {
  text-align: left;
}

.stats__value {
  font-variant-numeric: tabular-nums;
}

.stats__label {
  margin-top: var(--space-xs);
  max-width: 260px;
}

@media (max-width: 768px) {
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
