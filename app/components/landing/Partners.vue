<template>
  <section id="partners" class="landing-section">
    <div v-reveal class="landing-section__inner fade-in">
      <h2 class="text-h2 text-heading">Партнёры</h2>
      <div class="partners__grid">
        <div
          v-for="i in 6"
          :key="i"
          v-reveal
          class="partners__item card fade-in"
        >
          <div class="text-body-subtle" style="text-align: center; padding: var(--space-md);">
            Партнер {{ i }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.partners__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: var(--space-md);
  margin-top: var(--space-lg);
}

.partners__item {
  padding: var(--space-md);
}

.landing-section__inner {
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 var(--space-xl);
}
</style>
