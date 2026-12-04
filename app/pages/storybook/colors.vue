<template>
  <div>
    <h1 class="text-h3 text-heading">Цвета</h1>
    <UiKitColorsShowcase />
  </div>
</template>

<script setup lang="ts">
import UiKitColorsShowcase from '~/components/ui-kit/ColorsShowcase.vue'

definePageMeta({
  layout: 'storybook',
})
</script>

<style scoped>
h1 {
  margin-bottom: var(--space-lg);
}
</style>
