<template>
  <section id="cases" class="landing-section landing-section--alt">
    <div v-reveal class="landing-section__inner fade-in">
      <h2 class="text-h2 text-heading">Кейсы</h2>
      <div class="cases__grid">
        <div
          v-for="i in 3"
          :key="i"
          v-reveal
          class="card case-card fade-in"
        >
          <div class="text-h4 text-heading">Кейс {{ i }}</div>
          <p class="text-body text-body-subtle" style="margin-top: var(--space-sm);">
            Описание кейса и результатов.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cases__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--space-md);
  margin-top: var(--space-lg);
}

.case-card {
  padding: var(--space-md);
}

.landing-section__inner {
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 var(--space-xl);
}
</style>
