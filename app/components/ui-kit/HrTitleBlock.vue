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
      :class="animationClass"
      :src="image"
      :alt="imageAlt"
      loading="lazy"
      draggable="false"
    />

    <div
      v-else-if="icon && iconSecond"
      class="hr-title-block__sprite-wrap"
      aria-hidden="true"
    >
      <svg
        class="hr-title-block__sprite hr-title-block__sprite--layer hr-title-block__sprite--layer-base"
      >
        <use :href="`#${icon}`"></use>
      </svg>

      <svg
        class="hr-title-block__sprite hr-title-block__sprite--layer hr-title-block__sprite--layer-top"
        :class="animationClass"
      >
        <use :href="`#${iconSecond}`"></use>
      </svg>
    </div>

    <svg
      v-else-if="icon"
      class="hr-title-block__sprite"
      :class="animationClass"
      aria-hidden="true"
    >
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
  iconSecond?: string; // второй слой поверх icon: 'icon-mark-6.1'
  buttonText?: string;
  buttonHref?: string;
  animation?: "rotate" | "float" | "pulse" | "none";
}

const props = withDefaults(defineProps<Props>(), {
  topText: undefined,
  subtitle: undefined,
  image: undefined,
  imageAlt: "",
  icon: undefined,
  iconSecond: undefined,
  buttonText: undefined,
  buttonHref: undefined,
  animation: "none",
});

const animationClass = computed(() =>
  props.animation === "none" ? "" : `hr-title-block--anim-${props.animation}`,
);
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

/* Обёртка для двух наложенных иконок */
.hr-title-block__sprite-wrap {
  position: relative;
  flex-shrink: 0;
  width: 320px;
  height: 240px;
  pointer-events: none;
  user-select: none;
}

/* Слои: одинаковые габариты, центрирование через margin: auto */
.hr-title-block__sprite--layer {
  position: absolute;
  inset: 0;
  margin: auto;
  color: var(--color-bg-brand);
}

/* Нижний слой: статичный, уменьшенный, под верхним */
.hr-title-block__sprite--layer-base {
  transform: scale(0.85);
  z-index: 0;
}

/* Верхний слой: поверх нижнего */
.hr-title-block__sprite--layer-top {
  z-index: 1;
}

/* ---------- Анимации картинки ---------- */

/* Вращение — для круглых иконок */
@keyframes hr-title-spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

/* Плавное покачивание вверх-вниз — для картинок и блобов */
@keyframes hr-title-float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-12px);
  }
}

/* Пульсация масштаба — для акцентных фигур */
@keyframes hr-title-pulse {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.06);
  }
}

.hr-title-block--anim-rotate {
  animation: hr-title-spin 14s linear infinite;
}

.hr-title-block--anim-float {
  animation: hr-title-float 4s ease-in-out infinite;
}

.hr-title-block--anim-pulse {
  animation: hr-title-pulse 3s ease-in-out infinite;
}

/* На тач-устройствах и при prefers-reduced-motion анимации отключаем */
@media (prefers-reduced-motion: reduce) {
  .hr-title-block--anim-rotate,
  .hr-title-block--anim-float,
  .hr-title-block--anim-pulse {
    animation: none;
  }
}

/* ---------- Адаптив ---------- */
@media (max-width: 1024px) {
  .hr-title-block {
    flex-direction: column;
    align-items: flex-start;
    position: relative;
  }

  .hr-title-block__image,
  .hr-title-block__sprite,
  .hr-title-block__sprite-wrap {
    max-width: 96px;
    max-height: 96px;
  }

  .hr-title-block__image,
  .hr-title-block__sprite,
  .hr-title-block__sprite-wrap {
    position: absolute;
    top: -10px;
    right: 0;
  }

  .hr-title-block__top-text {
    font-size: 14px;
  }

  .hr-title-block__title,
  .hr-title-block__subtitle {
    font-size: clamp(30px, 5vw, 60px);
  }

  /* на мобилке слой-иконка должен ужаться вместе с обёрткой */
  .hr-title-block__sprite--layer {
    width: 96px;
    height: 96px;
  }

  /* пропорция «нижний меньше верхнего» сохраняется */
  .hr-title-block__sprite--layer-base {
    transform: scale(0.85);
  }
}
</style>
