<template>
  <div class="title-block" :class="rootClass">
    <!-- Левая колонка: метка сверху, кнопка прижата к низу -->
    <div class="title-block__side">
      <div class="title-block__label">
        <svg class="svg18 title-block__icon" aria-hidden="true">
          <use href="#icon-logo-small"></use>
        </svg>
        <span class="title-block__top-text">{{ topText }}</span>
      </div>

      <UiKitButton
        v-if="buttonText"
        class="title-block__button"
        variant="outline"
        size="md"
        :uppercase="buttonUppercase"
        :to="buttonHref"
      >
        {{ buttonText }}
        <svg v-if="buttonIcon" class="svg16" aria-hidden="true">
          <use :href="`#${buttonIcon}`"></use>
        </svg>
      </UiKitButton>
    </div>

    <!-- Центр: заголовок (чёрный + серый текст в одном потоке) и описание -->
    <div class="title-block__content">
      <h2 class="title-block__heading">
        <span class="title-block__title">{{ title }}</span>
        <span v-if="subtitle" class="title-block__subtitle">{{
          subtitle
        }}</span>
      </h2>

      <p v-if="description" class="title-block__description">
        {{ description }}
      </p>
    </div>

    <!-- Правая часть: картинка / два слоя / одна иконка -->
    <img
      v-if="image"
      class="title-block__image"
      :class="animationClass"
      :style="iconStyle"
      :src="image"
      :alt="imageAlt"
      loading="lazy"
      draggable="false"
    />

    <div
      v-else-if="icon && iconSecond"
      class="title-block__sprite-wrap"
      :style="iconStyle"
      aria-hidden="true"
    >
      <svg
        class="title-block__sprite title-block__sprite--layer title-block__sprite--layer-base"
      >
        <use :href="`#${icon}`"></use>
      </svg>

      <svg
        class="title-block__sprite title-block__sprite--layer title-block__sprite--layer-top"
        :class="animationClass"
      >
        <use :href="`#${iconSecond}`"></use>
      </svg>
    </div>

    <svg
      v-else-if="icon"
      class="title-block__sprite"
      :class="animationClass"
      :style="iconStyle"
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
  description?: string; // абзац под заголовком
  image?: string; // путь к файлу из паблика: '/image/about/logo.png'
  imageAlt?: string;
  icon?: string; // id символа из спрайта: 'about-logo-rotate'
  iconSecond?: string; // второй слой поверх icon: 'icon-mark-6.1'
  iconSize?: number; // размер иконки в px, по умолчанию — из CSS
  buttonText?: string;
  buttonHref?: string;
  buttonIcon?: string; // иконка в кнопке: 'icon-arrow-up' и т.п.
  buttonUppercase?: boolean;
  animation?: "rotate" | "float" | "pulse" | "none";
  white?: boolean; // весь текст белый — для тёмных секций
}

const props = withDefaults(defineProps<Props>(), {
  topText: undefined,
  subtitle: undefined,
  description: undefined,
  image: undefined,
  imageAlt: "",
  icon: undefined,
  iconSecond: undefined,
  iconSize: undefined,
  buttonText: undefined,
  buttonHref: undefined,
  buttonIcon: undefined,
  buttonUppercase: false,
  animation: "none",
});

const animationClass = computed(() =>
  props.animation === "none" ? "" : `title-block--anim-${props.animation}`,
);

const iconStyle = computed(() =>
  props.iconSize
    ? { width: `${props.iconSize}px`, height: `${props.iconSize}px` }
    : undefined,
);

const hasVisual = computed(() => Boolean(props.image || props.icon));

const rootClass = computed(() => ({
  'title-block--white': props.white,
  'title-block--no-visual': !hasVisual.value,
}));

</script>

<style scoped>
/* Три колонки: метка/кнопка — контент — иконка */
.title-block {
  display: grid;
  grid-template-columns: 200px minmax(0, 1fr) auto;
  gap: var(--space-xl);
  align-items: stretch;
}

/* Нет иконки/картинки — две колонки: контент забирает всё место */
.title-block--no-visual {
  grid-template-columns: 200px minmax(0, 1fr);
}

/* Левая колонка: метка сверху, кнопка снизу */
.title-block__side {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-lg);
}

/* Метка: иконка + текст, как section-label из global */
.title-block__label {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
}

.title-block__icon {
  color: var(--color-bg-brand);
  flex-shrink: 0;
}

.title-block__top-text {
  font-family: var(--font-neo);
  font-size: 16px;
  font-weight: 400;
  letter-spacing: -0.3px;
  line-height: 1.3;
  color: var(--color-text-heading);
}

.title-block__button {
  align-self: flex-start;
}

/* Центральная колонка */
.title-block__content {
  min-width: 0;
  max-width: 590px;
}

.title-block--no-visual .title-block__content {
  max-width: 100%;
}

/* Заголовок и серая часть — в одном текстовом потоке:
   короткие («Новости компании») встают в строку,
   длинные («Надежные решения / для вашего бизнеса») переносятся сами */
.title-block__heading {
  margin: 0;
  font-family: var(--font-somic);
  font-weight: 700;
  font-size: clamp(36px, 5vw, 60px);
  line-height: 1.1;
  letter-spacing: -0.02em;
}

.title-block__title {
  color: var(--color-text-heading);
}

.title-block__subtitle {
  color: var(--color-text-body-subtle);
}

.title-block__description {
  margin: var(--space-md) 0 0;
  max-width: 490px;
  font-family: var(--font-onest);
  font-size: 16px;
  line-height: 1.5;
  color: var(--color-text-body);
}

/* Картинка справа (файл из паблика) */
.title-block__image {
  flex-shrink: 0;
  max-width: 320px;
  max-height: 270px;
  object-fit: contain;
  pointer-events: none;
  user-select: none;
}

/* Иконка из спрайта */
.title-block__sprite {
  flex-shrink: 0;
  width: 320px;
  height: 240px;
  pointer-events: none;
  user-select: none;
  color: var(--color-bg-brand);
}

/* Обёртка для двух наложенных иконок */
.title-block__sprite-wrap {
  position: relative;
  flex-shrink: 0;
  width: 320px;
  height: 240px;
  pointer-events: none;
  user-select: none;
}

/* Слои: одинаковые габариты, центрирование через margin: auto */
.title-block__sprite--layer {
  position: absolute;
  inset: 0;
  margin: auto;
  color: var(--color-bg-brand);
}

/* Нижний слой: статичный, уменьшенный, под верхним */
.title-block__sprite--layer-base {
  /* transform: scale(0.85); */
  z-index: 0;
}

/* Верхний слой: поверх нижнего */
.title-block__sprite--layer-top {
  z-index: 1;
}

/* ---------- Анимации картинки ---------- */

@keyframes title-spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes title-float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-12px);
  }
}

@keyframes title-pulse {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.06);
  }
}

.title-block--anim-rotate {
  animation: title-spin 14s linear infinite;
}

.title-block--anim-float {
  animation: title-float 4s ease-in-out infinite;
}

.title-block--anim-pulse {
  animation: title-pulse 3s ease-in-out infinite;
}

/* ---------- Белая тема: для тёмных секций ---------- */
.title-block--white .title-block__top-text,
.title-block--white .title-block__title,
.title-block--white .title-block__description {
  color: var(--color-bg-white);
}

/* серая часть заголовка — белая с прозрачностью, сохраняет двухцветность */
.title-block--white .title-block__subtitle {
  color: rgba(255, 255, 255, 0.5);
}

/* иконка в метке тоже белеет */
.title-block--white .title-block__icon {
  color: var(--color-bg-white);
}

@media (prefers-reduced-motion: reduce) {
  .title-block--anim-rotate,
  .title-block--anim-float,
  .title-block--anim-pulse {
    animation: none;
  }
}

/* ---------- Адаптив ---------- */
@media (max-width: 1024px) {
  .title-block {
    position: relative;
    grid-template-columns: 1fr;
    align-items: start;
  }

  .title-block__side {
    gap: var(--space-md);
  }

  /* кнопка — после контента, а не прижата к низу колонки */
  .title-block__side {
    order: 0;
  }

  .title-block__content {
    order: 1;
    max-width: 100%;
  }

  .title-block__side .title-block__button {
    order: 2;
    margin-top: var(--space-md);
  }

  .title-block__image,
  .title-block__sprite,
  .title-block__sprite-wrap {
    position: absolute;
    top: -10px;
    right: 0;
    max-width: 96px;
    max-height: 96px;
    width: 96px;
    height: 96px;
  }

  /* inline-размеры из iconStyle перекрываем — слои ужмутся вместе с обёрткой */
  .title-block__sprite--layer {
    width: 96px;
    height: 96px;
  }

  .title-block__top-text {
    font-size: 14px;
  }

  .title-block__heading {
    font-size: clamp(30px, 5vw, 60px);
  }
}
</style>
