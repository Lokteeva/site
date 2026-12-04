<template>
  <section id="stats" class="landing-section landing-section--alt">
    <div class="landing-section__inner">
      <h2 class="text-h2 text-heading">Статистика</h2>
      <div class="stats__grid">
        <div class="stats__card">
          <div class="text-h1 text-brand">10+</div>
          <div class="text-body text-body-subtle">Лет на рынке</div>
        </div>
        <div class="stats__card">
          <div class="text-h1 text-brand">500+</div>
          <div class="text-body text-body-subtle">Клиентов</div>
        </div>
        <div class="stats__card">
          <div class="text-h1 text-brand">50+</div>
          <div class="text-body text-body-subtle">Сотрудников</div>
        </div>
        <div class="stats__card">
          <div class="text-h1 text-brand">1M+</div>
          <div class="text-body text-body-subtle">Пользователей</div>
        </div>
      </div>
    </div>
  </section>
</template>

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
