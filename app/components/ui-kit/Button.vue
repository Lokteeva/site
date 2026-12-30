<template>
  <component
    :is="to ? NuxtLink : 'button'"
    :to="to"
    :type="to ? undefined : 'button'"
    :disabled="to ? undefined : disabled || undefined"
    :aria-disabled="to ? disabled || undefined : undefined"
    :class="buttonClass"
  >
    <slot />
  </component>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    /** Внешний вид */
    variant?:
      | "white-sm"
      | "primary" // цветной фон
      | "outline" // без фона, с обводкой
      | "ghost" // без фона, без обводки
      | "dark" // тёмный фон, белый текст
      | "dark-outline" // без фона, тёмная обводка, тёмный текст
      | "dark-icon" // круглый 40×40
      | "icon" // только иконка, без фона
      | "icon-outline" // только иконка, с обводкой
      | "icon-white" // только иконка, белый фон
      | "icon-dark" // только иконка для тёмного фона: белая стрелка
      | "hero"; // белая (для тёмных фонов)
    /** Размер */
    size?: "xl" | "lg" | "md" | "sm";
    /** Ссылка */
    to?: string;
    uppercase?: boolean;
    disabled?: boolean;
  }>(),
  {
    variant: "primary",
  },
);

const NuxtLink = resolveComponent("NuxtLink");

// Размер по умолчанию зависит от варианта, но всегда можно задать явно:
// иконки — md (40px), тёмные обычные — md, остальные — lg
const resolvedSize = computed(() => {
  if (props.size) return props.size;

  if (props.variant.startsWith("icon") || props.variant === "dark-icon") {
    return "md";
  }

  return props.variant === "dark" || props.variant === "dark-outline"
    ? "md"
    : "lg";
});

const buttonClass = computed(() =>
  [
    "btn",
    `btn--${props.variant}`,
    `btn--size-${resolvedSize.value}`,
    props.uppercase === true ? "btn--uppercase" : "",
    props.uppercase === false ? "btn--no-uppercase" : "",
  ]
    .filter(Boolean)
    .join(" "),
);
</script>

<style scoped>
/* === Базовые стили === */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-xs);
  height: var(--btn-height, 60px);
  padding: 0 28px;
  border-radius: var(--radius-pill);
  font-family: var(--font-onest);
  font-weight: 700;
  font-size: var(--btn-font-size, 12px);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  text-decoration: none;
  cursor: pointer;
  border: none;
  background: none;
  transition:
    background 0.2s,
    border-color 0.2s,
    color 0.2s,
    filter 0.2s;
}

.btn svg {
  flex-shrink: 0;
}

.btn:disabled,
.btn[aria-disabled="true"] {
  opacity: 0.5;
  pointer-events: none;
}

/* === Размеры === */

.btn--size-md {
  --btn-height: 40px;
  --btn-font-size: 14px;
  font-weight: 500;
  text-transform: none;
  letter-spacing: normal;
}

.btn--size-sm {
  --btn-height: 38px;
  --btn-font-size: 14px;
}

/* === Primary (ховер не меняем) === */
.btn--primary {
  background: var(--color-bg-brand);
  color: var(--color-bg-white);
}

.btn--primary:hover {
  background: linear-gradient(180deg, #11192b 30%, #1f50fe 100%);
}

/* === Outline: подсветка снизу === */
.btn--outline {
  background: transparent;
  border: 1.5px solid var(--color-border-on-dark);
  color: var(--color-text-heading);
}

.btn--outline:hover {
  background: linear-gradient(
    180deg,
    transparent 30%,
    rgba(185, 204, 255, 0.45) 100%
  );
}

/* === Ghost (ховер не меняем) === */
.btn--ghost {
  background: transparent;
  color: var(--color-text-heading);
}

.btn--ghost:hover {
  background: var(--color-bg-brand-active);
}

/* === Dark (тёмный фон, белый текст) === */
.btn--dark {
  background: var(--color-text-heading);
  color: var(--color-bg-white);
  padding: 10px 16px;
}

.btn--dark:hover {
  background: linear-gradient(180deg, #11192b 30%, #1f50fe 100%);
}

/* === Dark с обводкой (для тёмных фонов) === */
.btn--dark-outline {
  background: transparent;
  border: 1.5px solid rgba(255, 255, 255, 0.4);
  color: var(--color-bg-white);
  padding: 10px 16px;
}

.btn--dark-outline:hover {
  border-color: rgba(255, 255, 255, 0.8);
  background: linear-gradient(
    180deg,
    transparent 30%,
    rgba(31, 80, 254, 0.45) 100%
  );
}

/* === Круглая тёмная иконка === */
.btn--dark-icon {
  background: var(--color-text-heading);
  color: var(--color-bg-white);
  width: var(--btn-height, 40px);
  height: var(--btn-height, 40px);
  padding: 11px;
  border-radius: 50%;
}

.btn--dark-icon svg {
  width: 18px;
  height: 18px;
}

.btn--dark-icon:hover {
  background: linear-gradient(180deg, #11192b 30%, #1f50fe 100%);
}

/* === Icon-варианты: общий каркас === */
.btn--icon,
.btn--icon-outline,
.btn--icon-white,
.btn--icon-dark {
  width: var(--btn-height, 40px);
  height: var(--btn-height, 40px);
  padding: 0;
  border-radius: 50%;
  color: var(--color-text-heading);
}

.btn--icon,
.btn--icon-outline,
.btn--icon-dark {
  background: transparent;
}

.btn--icon-outline {
  border: 1.5px solid var(--color-border-on-dark);
}

/* icon — не меняем */
.btn--icon:hover {
  border-color: var(--color-text-heading);
  background: var(--color-bg-brand-active);
}

/* icon-outline — подсветка снизу, как у outline */
.btn--icon-outline:hover {
  border-color: rgba(31, 80, 254, 0.4);
  background: linear-gradient(
    180deg,
    transparent 30%,
    rgba(185, 204, 255, 0.45) 100%
  );
}

.btn--icon svg,
.btn--icon-outline svg,
.btn--icon-dark svg {
  width: 18px;
  height: 18px;
}

/* === Icon White (ховер не меняем) === */
.btn--icon-white {
  background: var(--color-bg-white);
  color: #0a0f1e;
}

.btn--icon-white:hover {
  background: var(--color-bg-brand-active);
}

.btn--icon-white svg {
  width: 16px;
  height: 16px;
}

/* Для тёмного фона: прозрачная кнопка, белая стрелка (не меняем) */
.btn--icon-dark {
  color: var(--color-bg-white);
}

.btn--icon-dark:hover {
  background: var(--color-bg-brand-active);
  color: var(--color-text-heading);
}

/* === Hero (белая для тёмных фонов) === */
.btn--hero {
  gap: 10px;
  padding: 10px 16px;
  background: var(--color-bg-white);
  color: #0a0f1e;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.08em;
}

.btn--hero:hover {
  background: linear-gradient(180deg, #ffffff 30%, #b9ccff 100%);
}

/* белая 38 */
.btn--white-sm {
  height: 38px;
  background: var(--color-bg-white);
  color: var(--color-text-heading);
  padding: 10px 16px;
  text-transform: none;
  font-weight: 500;
  letter-spacing: normal;
}

.btn--white-sm svg {
  width: 16px;
  height: 16px;
}

.btn--white-sm:hover {
  background: linear-gradient(180deg, #ffffff 30%, #b9ccff 100%);
}

/* === Размеры === */
.btn--size-xl {
  --btn-height: 60px;
  --btn-font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.btn--size-lg {
  --btn-height: 48px;
  --btn-font-size: 14px;
  font-weight: 500;
  text-transform: none;
  letter-spacing: normal;
}

/* === Принудительный апперкейс === */
.btn.btn--uppercase {
  text-transform: uppercase;
  letter-spacing: 0;
  font-weight: 600;
  font-size: 14px;
  line-height: 100%;
  padding: 11px 40px;
}

/* === Принудительное отключение === */
.btn.btn--no-uppercase {
  text-transform: none;
  letter-spacing: normal;
}

@media (max-width: 1140px) {
  .btn.btn--uppercase {
    padding: 7px 32px;
  }
}

@media (max-width: 1057px) {
  .btn.btn--uppercase {
    padding: 5px 16px;
  }
}
</style>
