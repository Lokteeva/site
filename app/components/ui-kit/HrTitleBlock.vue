<template>
  <div class="hr-title-block">
    <div class="hr-title-block__content">
      <div class="hr-title-block__label">
        <svg class="svg18 hr-title-block__icon" aria-hidden="true">
          <use href="#icon-logo-small"></use>
        </svg>
        <span class="hr-title-block__top-text">{{ topText }}</span>
      </div>

      <h2 class="hr-title-block__title">{{ title }}</h2>
      <p class="hr-title-block__subtitle">{{ subtitle }}</p>

      <UiKitButton
        v-if="buttonText"
        class="mt-30"
        variant="dark"
        :to="buttonHref"
      >
        {{ buttonText }}
      </UiKitButton>
    </div>

    <!-- Картинка из паблика: png или готовый svg-файл -->
    <img
      v-if="image"
      class="hr-title-block__image"
      :src="image"
      :alt="imageAlt"
      loading="lazy"
      draggable="false"
    />

    <!-- Иконка из SVG-спрайта -->
    <svg v-else-if="icon" class="hr-title-block__sprite" aria-hidden="true">
      <use :href="`#${icon}`"></use>
    </svg>
  </div>
</template>

<script setup lang="ts">
interface Props {
  topText?: string;
  title: string;
  subtitle?: string;
  image?: string; // путь к файлу из паблика: '/image/about/logo.png'
  imageAlt?: string;
  icon?: string; // id символа из спрайта: 'about-logo-rotate'
  buttonText?: string;
  buttonHref?: string;
}

withDefaults(defineProps<Props>(), {
  topText: undefined,
  subtitle: undefined,
  image: undefined,
  imageAlt: "",
  icon: undefined,
  buttonText: undefined,
  buttonHref: undefined,
});
</script>

<style scoped>
.hr-title-block {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-xl);
}

/* Левая часть: метка + заголовки + кнопка */
.hr-title-block__content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0; /* заголовки сжимаются, не выталкивая картинку */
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
  font-family: var(--font-somic);
  font-weight: 700;
  font-size: clamp(36px, 5vw, 60px);
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: var(--color-text-heading);
  margin: 0;
}

/* Подзаголовок — тот же кегль, но приглушённым цветом */
.hr-title-block__subtitle {
  font-family: var(--font-somic);
  font-weight: 700;
  font-size: clamp(36px, 5vw, 60px);
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: var(--color-text-body-subtle);
  margin: 0;
}

/* Картинка справа (файл из паблика) */
.hr-title-block__image {
  flex-shrink: 0;
  max-width: 320px;
  max-height: 270px;
  object-fit: contain;
  pointer-events: none;
  user-select: none;
}

/* Картинка справа (символ из SVG-спрайта) */
.hr-title-block__sprite {
  flex-shrink: 0;
  width: 320px;
  height: 240px;
  pointer-events: none;
  user-select: none;
  color: var(
    --color-bg-brand
  ); /* работает, если в спрайте fill="currentColor" */
}

/* ---------- Адаптив ---------- */
@media (max-width: 1024px) {
  .hr-title-block {
    flex-direction: column;
    align-items: flex-start;
  }

  .hr-title-block__image,
  .hr-title-block__sprite {
    order: -1; /* на мобильных картинка сверху */
    max-width: 200px;
    max-height: 180px;
  }

  .hr-title-block__sprite {
    width: 200px;
    height: 180px;
  }
}
</style>
