<template>
  <article class="benefit-card">
    <div class="benefit-card__icon-wrapper">
      <!-- Здесь можно подключить SVG спрайт или компонент иконки -->
      <div class="benefit-card__icon-placeholder">
        {{ icon }}
      </div>
    </div>
    <h3 class="benefit-card__title">{{ title }}</h3>
    <p class="benefit-card__text">{{ text }}</p>
  </article>
</template>

<script setup lang="ts">
defineProps<{
  icon: string;
  title: string;
  text: string;
}>();
</script>

<style scoped>
.benefit-card {
  background: var(--color-bg-white);
  padding: 24px;
  border-radius: var(--radius-lg);
  box-shadow: 0 4px 16px rgba(16, 24, 40, 0.04);
  display: flex;
  flex-direction: column;
  gap: 16px;
  height: 100%;
}

.benefit-card__icon-wrapper {
  width: 48px;
  height: 48px;
  background: rgba(31, 80, 255, 0.1);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-bg-brand);
  font-weight: 700;
}

.benefit-card__title {
  font-family: var(--font-somic);
  font-size: 18px;
  font-weight: 700;
  color: var(--color-text-heading);
  margin: 0;
}

.benefit-card__text {
  font-family: var(--font-somic);
  font-size: 14px;
  line-height: 1.5;
  color: var(--color-text-body);
  margin: 0;
}
</style>
