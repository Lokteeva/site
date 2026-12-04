<template>
  <div>
    <h1 class="text-h3 text-heading">Site B</h1>
    <p class="text-body text-body-subtle">Главная страница сайта B</p>

    <section class="demo-section">
    123
    </section>
  </div>
</template>

<script setup lang="ts">

definePageMeta({
  layout: 'site-b',
})
</script>

<style scoped>
.demo-section {
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid #E5E7EB;
}
</style>
