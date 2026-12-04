<template>
  <div>
    <h1 class="text-h3 text-heading">Site A</h1>
    <p class="text-body text-body-subtle">Главная страница сайта A</p>

    <section class="demo-section">
      <h2 class="text-h4 text-heading">Примеры из UI-kit</h2>
      <TypographyShowcase />
    </section>
  </div>
</template>

<script setup lang="ts">
import TypographyShowcase from '~/components/ui-kit/TypographyShowcase.vue'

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
