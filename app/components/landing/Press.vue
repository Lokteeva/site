<template>
  <section id="press" class="landing-section">
    <div v-reveal class="landing-section__inner fade-in">
      <h2 class="text-h2 text-heading">О нас пишут</h2>
      <div class="press__grid">
        <div
          v-for="i in 3"
          :key="i"
          v-reveal
          class="card press-card fade-in"
        >
          <p class="text-body text-body" style="font-style: italic; margin-top: var(--space-sm);">
            «Цитата из СМИ о нашей компании.»
          </p>
          <div class="text-body-subtle" style="margin-top: var(--space-sm);">Источник {{ i }}</div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.press__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--space-md);
  margin-top: var(--space-lg);
}

.press-card {
  padding: var(--space-md);
}

.landing-section__inner {
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 var(--space-xl);
}
</style>
