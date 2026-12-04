<template>
  <section id="solutions" class="landing-section landing-section--alt">
    <div v-reveal class="landing-section__inner fade-in">
      <h2 class="text-h2 text-heading">Готовые решения</h2>
      <div class="solutions__grid">
        <div
          v-for="i in 4"
          :key="i"
          v-reveal
          class="card solution-card fade-in"
          :style="{ '--reveal-delay': `${(i - 1) * 100}ms` }"
        >
          <div class="text-h4 text-heading">Решение {{ i }}</div>
          <p
            class="text-body text-body-subtle"
            style="margin-top: var(--space-sm)"
          >
            Краткое описание решения.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.solutions__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--space-md);
  margin-top: var(--space-lg);
}

.solution-card {
  padding: var(--space-md);
}

.landing-section__inner {
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 var(--space-xl);
}
</style>
