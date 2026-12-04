<template>
  <div class="storybook-index">
    <h1 class="storybook-index__title">Storybook</h1>
    <p class="storybook-index__subtitle">Выберите раздел в меню слева</p>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'storybook',
})
</script>

<style scoped>
.storybook-index__title {
  font-family: 'Onest', sans-serif;
  font-size: 32px;
  font-weight: 700;
  color: #101828;
  margin: 0 0 0.5rem 0;
}

.storybook-index__subtitle {
  font-family: 'Onest', sans-serif;
  font-size: 18px;
  color: #6A7282;
  margin: 0;
}
</style>
