<template>
  <div class="storybook-index">
    <h1 class="text-h3 text-heading">Storybook</h1>
    <p class="text-body text-body-subtle">Выберите раздел в меню слева</p>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'storybook',
})
</script>

<style scoped>
.storybook-index {
  margin-bottom: var(--space-xl);
}
</style>
