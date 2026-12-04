<template>
  <div>
    <h1 class="text-h3 text-heading">Иконки</h1>
    <UiKitIconsShowcase />
  </div>
</template>

<script setup lang="ts">
import UiKitIconsShowcase from '~/components/ui-kit/IconsShowcase.vue'

definePageMeta({
  layout: 'storybook',
})
</script>

<style scoped>
h1 {
  margin-bottom: var(--space-lg);
}
</style>
