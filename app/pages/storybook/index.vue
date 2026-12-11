<template>
  <div class="storybook-index">
    <div>
      <h1 class="text-h3 text-heading">Storybook</h1>
      <p class="text-body text-body-subtle">Выберите раздел в меню слева</p>
    </div>

    <!-- с кнопкой -->
    <UiKitHrTitleBlock
      icon="icon-logo-small"
      top-text="Пример заголовка с кнопкой"
      title="Мы больше,"
      subtitle="чем просто команда"
      button-text="Наша компания"
      button-href="/about"
    />

    <!--без кнопки -->
    <UiKitHrTitleBlock
      image="/image/hr/4.png"
      top-text="Без кнопки"
      title="Твоя работа"
      subtitle="— больше, чем зарплата"
    />
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: "storybook",
});
</script>

<style scoped>
.storybook-index {
  margin-bottom: var(--space-xl);
  display: grid;
  gap: 50px;
}
</style>
