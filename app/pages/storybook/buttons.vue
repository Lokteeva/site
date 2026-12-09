<template>
  <div>
    <h1 class="text-h3 text-heading">Кнопки</h1>
    <UiKitButtonsShowcase />
  </div>
</template>

<script setup lang="ts">
import UiKitButtonsShowcase from '~/components/ui-kit/ButtonShowcase.vue'

definePageMeta({
  layout: 'storybook',
})
</script>

<style scoped>
h1 {
  margin-bottom: var(--space-lg);
}
</style>
