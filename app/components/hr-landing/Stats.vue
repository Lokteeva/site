<template>
  <section id="stats" class="landing-section">
    <div class="stats__grid">
      <div
        v-for="(stat, index) in stats"
        :key="stat.label"
        v-reveal
        class="stats__card fade-in"
        :style="{ '--reveal-delay': `${index * 100}ms` }"
      >
        <div class="typo-display-md text-brand">
          {{ stat.value.replace(/\+$/, "") }}<span
            v-if="stat.value.endsWith('+')"
            class="stats__suffix"
          >+</span>
        </div>
        <div class="text-caption text-color stats__label">
          {{ stat.label }}
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const stats = [
  {
    value: "13+",
    label: "Лет на рынке",
  },
  {
    value: "1000+",
    label: "ИТ - специалистов",
  },
  {
    value: "500+",
    label: "Реализованных проектов",
  },
  {
    value: "4",
    label: "Место на Хабр.карьера",
  },
];
</script>

<style scoped>
.landing-section {
  margin-top: 64px;
}

.stats__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}

.stats__card {
  text-align: left;
}

/* плюс — другим шрифтом и жирным */
.stats__suffix {
  font-family: var(--font-somic);
  font-weight: 500;
}

.stats__label {
  margin-top: var(--space-xs);
  max-width: 260px;
}

@media (max-width: 1024px) {
  .landing-section {
    margin-top: 24px;
  }

  .stats__grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 28px 24px;
  }
}
</style>
