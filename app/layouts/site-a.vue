<template>
  <div class="site-layout site-a">
    <header class="site-layout__header">
      <NuxtLink to="/" class="site-layout__back">← На главную</NuxtLink>
      <span class="site-layout__name">Site A</span>
    </header>
    <main class="site-layout__main">
      <NuxtPage />
    </main>
  </div>
</template>

<script setup lang="ts">

</script>

<style scoped>
.site-layout {
  min-height: 100vh;
}

.site-a {
  --site-primary: #1F50FE;
  --site-bg: #FFFFFF;
  --site-text: #101828;
}

.site-layout__header {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 2rem;
  background: var(--site-primary);
  color: #FFFFFF;
}

.site-layout__back {
  color: #FFFFFF;
  text-decoration: none;
  font-family: 'Onest', sans-serif;
  font-size: 14px;
}

.site-layout__back:hover {
  opacity: 0.8;
}

.site-layout__name {
  font-family: 'Onest', sans-serif;
  font-size: 18px;
  font-weight: 700;
}

.site-layout__main {
  padding: 2rem;
  max-width: 960px;
  margin: 0 auto;
}
</style>
