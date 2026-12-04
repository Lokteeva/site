<template>
  <div>
    <h1 class="text-h3 text-heading">Site B</h1>
    <p class="text-body text-body-subtle">Главная страница сайта B</p>

    <section class="demo-section">
      <h2 class="text-h4 text-heading">Примеры из UI-kit</h2>
      <ColorsShowcase />
    </section>
  </div>
</template>

<script setup lang="ts">
import ColorsShowcase from '~/components/ui-kit/ColorsShowcase.vue'

definePageMeta({
  layout: 'site-b',
})
</script>

<style scoped>
.demo-section {
  margin-top: var(--space-lg);
  padding-top: var(--space-lg);
  border-top: 1px solid var(--color-border-default);
}
</style>
