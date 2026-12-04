<template>
  <section id="stats" class="landing-section landing-section--alt">
    <div v-reveal class="landing-section__inner fade-in">
      <h2 class="text-h2 text-heading">Статистика</h2>
      <div class="stats__grid">
        <div
          v-for="stat in stats"
          :key="stat.label"
          v-reveal
          class="stats__card fade-in"
        >
          <div class="text-h1 text-brand">{{ stat.value }}</div>
          <div class="text-body text-body-subtle">{{ stat.label }}</div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const stats = [
  { value: "10+", label: "Лет на рынке" },
  { value: "500+", label: "Клиентов" },
  { value: "50+", label: "Сотрудников" },
  { value: "1M+", label: "Пользователей" },
];
</script>

<style scoped>
.landing-section--alt {
  background: var(--color-bg-neutral-soft);
}

.stats__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--space-lg);
  margin-top: var(--space-lg);
}

.stats__card {
  text-align: center;
  padding: var(--space-md);
}

.landing-section__inner {
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 var(--space-xl);
}
</style>
