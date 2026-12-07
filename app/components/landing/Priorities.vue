<template>
  <section id="priorities" class="landing-section">
    <div class="landing-section__inner">
      <h2 class="text-h2 text-heading col-span-4 col-start-1">Приоритеты</h2>
      <div class="priorities__list col-span-4 col-start-1">
        <div v-for="i in 5" :key="i" v-reveal class="priorities__item fade-in">
          <div class="text-h4 text-heading">Приоритет {{ i }}</div>
          <p
            class="text-body text-body-subtle"
            style="margin-top: var(--space-sm)"
          >
            Описание приоритета.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.priorities__list {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-lg);
  margin-top: var(--space-lg);
}

.priorities__item {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

@media (max-width: 1024px) {
  .priorities__list {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .priorities__list {
    grid-template-columns: repeat(2, 1fr);
    gap: var(--space-md);
  }
}

@media (max-width: 393px) {
  .priorities__list {
    grid-template-columns: repeat(2, 1fr);
    gap: var(--space-sm);
  }
}
</style>
