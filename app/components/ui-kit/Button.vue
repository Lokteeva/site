<template>
  <component
    :is="to ? 'NuxtLink' : 'button'"
    :to="to"
    :type="to ? undefined : 'button'"
    :class="buttonClass"
  >
    <slot />
  </component>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    /** Вариант кнопки */
    variant?:
      | "primary" // цветной фон
      | "outline" // без фона, с обводкой
      | "ghost" // без фона, без обводки
      | "icon" // только иконка, без фона
      | "icon-outline" // только иконка, с обводкой
      | "icon-white" // только иконка, белый фон
      | "hero"; // белая (для тёмных фонов)
    /** Ссылка */
    to?: string;
  }>(),
  {
    variant: "primary",
  },
);

const buttonClass = computed(() => `btn btn--${props.variant}`);
</script>

<style scoped>
/* === Базовые стили === */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-family: var(--font-heading);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  text-decoration: none;
  cursor: pointer;
  border: none;
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease,
    background 0.2s,
    border-color 0.2s,
    color 0.2s,
    filter 0.2s;
}

/* === Primary === */
.btn--primary {
  padding: 14px 28px;
  border-radius: 999px;
  background: var(--color-bg-brand);
  color: var(--color-bg-white);
  font-size: 12px;
}

.btn--primary:hover {
  filter: brightness(0.8);
}

/* === Outline === */
.btn--outline {
  padding: 14px 28px;
  border-radius: 999px;
  background: transparent;
  border: 1.5px solid var(--color-border-default);
  color: var(--color-text-heading);
  font-size: 12px;
}

.btn--outline:hover {
  border-color: var(--color-text-heading);
  background: var(--color-bg-neutral-soft);
}

/* === Ghost (текст + иконка, без фона) === */
.btn--ghost {
  padding: 14px 28px;
  border-radius: 999px;
  background: transparent;
  color: var(--color-text-heading);
  font-size: 12px;
}

.btn--ghost:hover {
  background: var(--color-bg-neutral-soft);
}

/* === Icon (только иконка, без фона) === */
.btn--icon {
  width: 40px;
  padding: 8px;
  border-radius: 50%;
  background: transparent;
  color: var(--color-text-heading);
}

.btn--icon:hover {
  background: var(--color-bg-neutral-soft);
}

.btn--icon svg {
  width: 18px;
  height: 18px;
}

/* === Icon Outline (только иконка, с обводкой) === */
.btn--icon-outline {
  padding: 8px;
  border-radius: 50%;
  background: transparent;
  border: 1.5px solid var(--color-border-default);
  color: var(--color-text-heading);
}

.btn--icon-outline:hover {
  border-color: var(--color-text-heading);
  background: var(--color-bg-neutral-soft);
}

.btn--icon-outline svg {
  width: 18px;
  height: 18px;
}

/* === Hero (белая для тёмных фонов) === */
.btn--hero {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 18px 32px;
  border-radius: 999px;
  background: #fff;
  color: #0a0f1e;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.08em;
}

.btn--hero:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);
}

/* === Icon White (только иконка, белый фон) === */
.btn--icon-white {
  width: 40px;
  height: 40px;
  padding: 0;
  border-radius: 50%;
  background: #fff;
  color: #0a0f1e;
}

.btn--icon-white:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
}

.btn--icon-white svg {
  width: 16px;
  height: 16px;
}
</style>
