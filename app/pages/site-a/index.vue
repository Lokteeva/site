<template>
  <div>
    <h1 class="text-h3 text-heading">Site A</h1>
    <p class="text-body text-body-subtle">Главная страница сайта A</p>

    <section class="demo-section">
      <!-- <h2 class="text-h4 text-heading">Примеры из UI-kit</h2>
      <TypographyShowcase /> -->
    </section>
  </div>
</template>

<script setup lang="ts">

definePageMeta({
  layout: 'site-a',
})
</script>

<style scoped>
.demo-section {
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid #E5E7EB;
}
</style>
