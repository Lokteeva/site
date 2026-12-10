<template>
  <div class="hr-title-block">
    <div class="hr-title-block__label">
      <svg class="svg18 hr-title-block__icon" aria-hidden="true">
        <use href="#icon-logo-small"></use>
      </svg>
      <span class="hr-title-block__top-text">{{ topText }}</span>
    </div>

    <h2 class="hr-title-block__title">{{ title }}</h2>
    <p class="hr-title-block__subtitle">{{ subtitle }}</p>
  </div>
</template>

<script setup lang="ts">
interface Props {
  topText?: string;
  title: string;
  subtitle?: string;
}

defineProps<Props>();
</script>

<style scoped>
.hr-title-block {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

/* Метка сверху: иконка + текст, как section-label из global */
.hr-title-block__label {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  margin-bottom: var(--space-md);
}

.hr-title-block__icon {
  color: var(--color-bg-brand);
  flex-shrink: 0;
}

.hr-title-block__top-text {
  font-family: var(--font-neo);
  font-size: 18px;
  font-weight: 400;
  letter-spacing: -0.64px;
  line-height: 22.4px;
  color: var(--color-text-heading);
}

/* Заголовок — Onest Bold по аналогии с text-h2 */
.hr-title-block__title {
  font-family: var(--font-onest);
  font-weight: 700;
  font-size: clamp(36px, 5vw, 60px);
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: var(--color-text-heading);
  margin: 0;
}

/* Подзаголовок — тот же кегль, но приглушённым цветом */
.hr-title-block__subtitle {
  font-family: var(--font-onest);
  font-weight: 700;
  font-size: clamp(36px, 5vw, 60px);
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: var(--color-text-body-subtle);
  margin: 0;
}
</style>
