<template>
  <div>
    <h1 class="text-h3 text-heading">Site A</h1>
    <p class="text-body text-body-subtle">Главная страница сайта A</p>

  </div>
</template>

<script setup lang="ts">

definePageMeta({
  layout: 'site-a',
})
</script>

<style scoped>
.demo-section {
  margin-top: var(--space-lg);
  padding-top: var(--space-lg);
  border-top: 1px solid var(--color-border-default);
}
</style>
