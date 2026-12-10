<template>
  <article
    class="hr-card"
    :class="[`hr-card--${tone}`, { 'hr-card--wide': wide }]"
  >
    <img
      v-if="image"
      class="hr-card__image"
      :src="image"
      :alt="title"
      loading="lazy"
      draggable="false"
    />

    <header class="hr-card__head">
      <h3 class="hr-card__title">{{ title }}</h3>
      <span
        v-if="arrow"
        class="hr-card__arrow hr-card__arrow--badge"
      >
        <svg class="svg24" aria-hidden="true">
          <use href="#icon-arrow-up"></use>
        </svg>
      </span>
    </header>

    <ul class="hr-card__tags chips">
      <li v-for="tag in tags" :key="tag">
        <UiKitTag :variant="tagsVariant">{{ tag }}</UiKitTag>
      </li>
    </ul>
  </article>
</template>

<script setup lang="ts">
import UiKitTag from "~/components/ui-kit/Tag.vue";

interface Props {
  title: string;
  tags: string[];
  image?: string;
  tone?: "white" | "brand" | "orange" | "graphite";
  wide?: boolean;
  arrow?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  tone: "white",
  wide: false,
  arrow: true,
});

const tagsVariant = computed(() => (props.tone === "white" ? "dark" : "light"));
</script>

<style scoped>
/* ---------- Основа ---------- */
.hr-card {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 400px;
  padding: var(--space-md);
  border-radius: var(--radius-lg);
  overflow: hidden;
  isolation: isolate; /* картинка не вылезет за скругления */
  transition: transform 0.3s ease;
}

.hr-card:hover {
  transform: scale(1.02);
  z-index: 1; /* растущая карточка перекрывает соседей, а не наоборот */
}

/* Широкая карточка занимает 2 колонки из 4 */
.hr-card--wide {
  grid-column: span 2;
}

/* ---------- Тоны ---------- */
.hr-card--white {
  background: var(--color-bg-white);
}

.hr-card--white .hr-card__title,
.hr-card--white .hr-card__arrow {
  color: var(--color-gray-900);
}

.hr-card--brand {
  background: var(--color-bg-brand);
}

.hr-card--orange {
  background: var(--color-orange-500);
}

.hr-card--graphite {
  background: var(--color-card-graphite);
}

.hr-card--brand,
.hr-card--orange,
.hr-card--graphite {
  color: var(--color-bg-white);
}

.hr-card--brand .hr-card__title,
.hr-card--orange .hr-card__title,
.hr-card--graphite .hr-card__title,
.hr-card--brand .hr-card__arrow,
.hr-card--orange .hr-card__arrow,
.hr-card--graphite .hr-card__arrow {
  color: var(--color-bg-white);
}

/* ---------- Картинка ---------- */
.hr-card__image {
  position: absolute;
  right: 0;
  bottom: 0;
  max-width: 70%;
  max-height: 75%;
  object-fit: contain;
  z-index: -1; /* под текстом и тегами */
  pointer-events: none;
  user-select: none;
  opacity: 0.35;
  transition: opacity 0.3s ease;
}

.hr-card:hover .hr-card__image {
  opacity: 1;
}

/* ---------- Шапка ---------- */
.hr-card__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-sm);
  width: 100%;
}

.hr-card__title {
  font-family: var(--font-somic);
  font-weight: 400;
  font-size: clamp(24px, 2.5vw, 36px);
  line-height: 1.15;
  letter-spacing: -0.02em;
  margin: 0;
  min-width: 0;            /* заголовок сжимается, не выталкивая стрелку */
  overflow-wrap: break-word;
}

/* ---------- Стрелка ---------- */
.hr-card__arrow {
  flex-shrink: 0;          /* стрелка всегда видна целиком */
  display: flex;
  transition: transform 0.25s ease;
}

.hr-card:hover .hr-card__arrow {
  transform: rotate(5deg) translate(2px, -2px);
}

/* ---------- Кружок: появляется на hover у всех карточек ---------- */
.hr-card__arrow--badge {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-pill);
  background: transparent;
  justify-content: center;
  align-items: center;
  transition: background-color 0.25s ease, color 0.25s ease;
}

/* Синяя карточка: белый круг, синяя иконка */
.hr-card--brand:hover .hr-card__arrow--badge {
  background: var(--color-bg-white);
  color: var(--color-bg-brand);
}

/* Оранжевая карточка: белый круг, оранжевая иконка */
.hr-card--orange:hover .hr-card__arrow--badge {
  background: var(--color-bg-white);
  color: var(--color-orange-500);
}

/* Графитовая карточка: белый круг, графитовая иконка */
.hr-card--graphite:hover .hr-card__arrow--badge {
  background: var(--color-bg-white);
  color: var(--color-card-graphite);
}

/* Белая карточка: тёмный круг, белая иконка */
.hr-card--white:hover .hr-card__arrow--badge {
  background: var(--color-gray-900);
  color: var(--color-bg-white);
}

/* ---------- Теги ---------- */
.hr-card__tags {
  margin-top: auto;        /* прижаты к низу карточки */
  display: flex;
  flex-wrap: wrap;         /* длинные теги переносятся, не выпирая за карточку */
  gap: 8px;
  max-width: 100%;
}

/* ---------- Адаптив ---------- */
@media (max-width: 768px) {
  .hr-card {
    height: auto;
    min-height: 320px;
  }

  .hr-card__tags {
    max-width: 100%;
  }

  .hr-card--wide {
    grid-column: auto;
  }
}
</style>
