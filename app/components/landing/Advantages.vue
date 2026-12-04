<template>
  <section id="advantages" class="landing-section landing-section--full">
    <div v-reveal class="landing-section__inner fade-in">
      <h2 class="text-h2 text-heading">Преимущества</h2>
      <div class="advantages__grid">
        <div
          v-for="i in 4"
          :key="i"
          v-reveal
          class="advantages__item fade-in"
        >
          <div class="text-h3 text-heading">Преимущество {{ i }}</div>
          <p class="text-body text-body-subtle" style="margin-top: var(--space-sm);">
            Описание преимущества.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.advantages__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--space-lg);
  margin-top: var(--space-lg);
}

.landing-section__inner {
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 var(--space-xl);
}
</style>
