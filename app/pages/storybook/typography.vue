<template>
  <div>
    <h1 class="text-h3 text-heading">Типографика</h1>
    <UiKitTypographyShowcase />
  </div>
</template>

<script setup lang="ts">
import UiKitTypographyShowcase from '~/components/ui-kit/TypographyShowcase.vue'

definePageMeta({
  layout: 'storybook',
})
</script>

<style scoped>
h1 {
  margin-bottom: var(--space-lg);
}
</style>
