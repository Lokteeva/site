<template>
  <header class="landing-header">
    <div class="landing-header__inner">
      <NuxtLink to="/" class="landing-header__logo">
        <span class="text-h4 text-heading">Logo</span>
      </NuxtLink>
      <nav class="landing-header__nav">
        <NuxtLink v-for="link in links" :key="link.to" :to="link.to" class="landing-header__link text-body text-body">
          {{ link.label }}
        </NuxtLink>
      </nav>
      <!-- переделать потом -->
      <!-- <UiKitBurgerMenu /> -->
    </div>
  </header>
</template>

<script setup lang="ts">
const links = [
  { to: '#main', label: 'Главный' },
  { to: '#about', label: 'О нас' },
  { to: '#stats', label: 'Статистика' },
  { to: '#partners', label: 'Партнёры' },
  { to: '#solutions', label: 'Готовые решения' },
  { to: '#advantages', label: 'Преимущества' },
  { to: '#cases', label: 'Кейсы' },
  { to: '#priorities', label: 'Приоритеты' },
  { to: '#career', label: 'Карьера' },
  { to: '#press', label: 'О нас пишут' },
]
</script>

<style scoped>
.landing-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--color-bg-white);
  border-bottom: 1px solid var(--color-border-default);
}

.landing-header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-sm) var(--space-xl);
  max-width: 1440px;
  margin: 0 auto;
}

.landing-header__nav {
  display: flex;
  gap: var(--space-md);
}

.landing-header__link {
  text-decoration: none;
  transition: color 0.15s;
}

.landing-header__link:hover {
  color: var(--color-bg-brand);
}
</style>
