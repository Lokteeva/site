<template>
  <div class="site-layout site-b">
    <header class="site-layout__header bg-orange">
      <NuxtLink to="/" class="text-link text-white">← На главную</NuxtLink>
      <span class="text-h4 text-white">Site B</span>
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

.site-layout__header {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 2rem;
}

.site-layout__main {
  padding: 2rem;
  max-width: 960px;
  margin: 0 auto;
}
</style>
