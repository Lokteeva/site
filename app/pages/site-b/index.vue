<template>
  <div>
    <h1 class="page-title">Site B</h1>
    <p class="page-subtitle">Главная страница сайта B</p>

    <!-- Пример использования общих компонентов -->
    <section class="demo-section">
      <h2 class="demo-section__title">Примеры из UI-kit</h2>
      <ColorsShowcase />
    </section>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'site-b',
})
</script>

<style scoped>
.page-title {
  font-family: 'Onest', sans-serif;
  font-size: 32px;
  font-weight: 700;
  color: #101828;
  margin: 0 0 0.5rem 0;
}

.page-subtitle {
  font-family: 'Onest', sans-serif;
  font-size: 18px;
  color: #6A7282;
  margin: 0 0 2rem 0;
}

.demo-section {
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid #e5e7eb;
}

.demo-section__title {
  font-family: 'Onest', sans-serif;
  font-size: 24px;
  font-weight: 500;
  color: #101828;
  margin: 0 0 1.5rem 0;
}
</style>
