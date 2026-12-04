<template>
  <section id="priorities" class="landing-section">
    <div v-reveal class="landing-section__inner fade-in">
      <h2 class="text-h2 text-heading">Приоритеты</h2>
      <div class="priorities__list">
        <div
          v-for="i in 5"
          :key="i"
          v-reveal
          class="priorities__item fade-in"
        >
          <div class="text-h4 text-heading">Приоритет {{ i }}</div>
          <p class="text-body text-body-subtle" style="margin-top: var(--space-sm);">
            Описание приоритета.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.priorities__list {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  margin-top: var(--space-lg);
}

.landing-section__inner {
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 var(--space-xl);
}
</style>
