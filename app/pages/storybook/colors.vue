<template>
  <div>
    <h1 class="storybook__page-title">Цвета</h1>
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
.storybook__page-title {
  font-family: 'Onest', sans-serif;
  font-size: 32px;
  font-weight: 700;
  color: #101828;
  margin: 0 0 2rem 0;
}
</style>
