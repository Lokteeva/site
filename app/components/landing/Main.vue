<template>
  <section id="main" class="landing-main">
    <div class="landing-main__inner">
      <h1 class="text-h1 text-heading">Заголовок первого экрана</h1>
      <p class="text-body text-body-subtle" style="max-width: 600px; margin-top: var(--space-md);">
        Краткое описание вашего продукта или услуги. Основной посыл для посетителя.
      </p>
      <div style="display: flex; gap: var(--space-sm); margin-top: var(--space-md);">
        <NuxtLink to="/site-a" class="text-link" style="color: var(--color-bg-brand); font-weight: 600;">
          Начать →
        </NuxtLink>
        <NuxtLink to="/storybook" class="text-link">
          Storybook
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.landing-main {
  padding: var(--space-xl) 0;
}

.landing-main__inner {
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 var(--space-xl);
}
</style>
