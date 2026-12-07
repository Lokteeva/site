<template>
  <section id="press" class="landing-section">
    <div v-reveal class="landing-section__inner fade-in press">
      <header class="press__header">
        <div class="press__header-aside">
          <span class="section-label section-label--light">
            <svg class="section-label__icon" viewBox="0 0 16 16" aria-hidden="true">
              <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.5" />
              <circle cx="8" cy="8" r="2" fill="currentColor" />
            </svg>
            О нас пишут
          </span>

          <div class="press__nav">
            <a href="#" class="btn btn--outline press__all">Все новости</a>
            <button
              type="button"
              class="press__arrow"
              :disabled="!canPrev"
              aria-label="Предыдущие новости"
              @click="prev"
            >
              <svg viewBox="0 0 16 16">
                <path
                  d="M10 3L5 8l5 5"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              class="press__arrow"
              :disabled="!canNext"
              aria-label="Следующие новости"
              @click="next"
            >
              <svg viewBox="0 0 16 16">
                <path
                  d="M6 3l5 5-5 5"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>

        <h2 class="text-h2 text-heading press__title">
          Новости <span class="press__title-sub">компании</span>
        </h2>
      </header>

      <!-- Карточки: колонки 2–4 сетки лендинга -->
      <div class="press__viewport">
        <ul
          class="press__track"
          :style="{ transform: `translateX(calc(-${offset} * (100% + var(--press-gap))))` }"
        >
          <li v-for="item in items" :key="item.id" class="press__item">
            <article class="press-card">
              <a href="#" class="press-card__link" :aria-label="item.title">
                <div class="press-card__media">
                  <img
                    v-if="item.image"
                    :src="item.image"
                    :alt="item.title"
                    class="press-card__img"
                    loading="lazy"
                  />
                  <div v-else class="press-card__placeholder" aria-hidden="true"></div>
                </div>
                <time class="text-caption press-card__date" :datetime="item.dateIso">
                  {{ item.date }}
                </time>
                <h3 class="text-heading press-card__title">{{ item.title }}</h3>
              </a>
            </article>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

interface NewsItem {
  id: string
  date: string
  dateIso: string
  title: string
  image: string
}

const items: NewsItem[] = [
  {
    id: 'award-2026',
    date: '22-23 мая, 2026',
    dateIso: '2026-05-22',
    title: 'Centicore Group заняла 2 место в премии CX WORLD AWARDS',
    image: ''
  },
  {
    id: 'analyst-days',
    date: '22-23 мая, 2026',
    dateIso: '2026-05-22',
    title: 'Centicore Group на конференции Analyst Days 2026',
    image: ''
  },
  {
    id: 'award-2026-2',
    date: '22-23 мая, 2026',
    dateIso: '2026-05-22',
    title: 'Centicore Group заняла 2 место в премии CX WORLD AWARDS',
    image: ''
  }
]

// На десктопе видно 3 карточки, прокрутка идёт по одной
const visible = ref(3)
const offset = ref(0)

const canPrev = computed(() => offset.value > 0)
const canNext = computed(() => offset.value < items.length - visible.value)

function prev() {
  if (canPrev.value) offset.value--
}

function next() {
  if (canNext.value) offset.value++
}
</script>

<style scoped>
.press {
  /* Локальная сетка: 4 колонки, как у .landing (паддинг inner'а уже даёт краевые 50px) */
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0 var(--space-md);
  --press-gap: var(--space-sm);
}

/* ---------- Шапка ---------- */
.press__header {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: subgrid;
}

.press__header-aside {
  grid-column: 1 / 2;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  min-height: 220px;
}

/* Навигация: кнопка и стрелки в столбик внизу слева, как в макете */
.press__nav {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-xs);
}

.press__all {
  padding: 14px 32px;
}

.press__arrow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: 1px solid var(--color-border-default);
  border-radius: 50%;
  background: var(--color-bg-white);
  color: var(--color-text-heading);
  cursor: pointer;
  transition: border-color 0.2s ease, opacity 0.2s ease;
}

.press__arrow svg {
  width: 16px;
  height: 16px;
}

.press__arrow:hover:not(:disabled) {
  border-color: var(--color-text-heading);
}

.press__arrow:disabled {
  opacity: 0.35;
  cursor: default;
}

.press__title {
  grid-column: 2 / -1;
  margin: 0;
}

.press__title-sub {
  color: var(--color-text-body-subtle);
}

/* ---------- Карточки ---------- */
.press__viewport {
  grid-column: 2 / -1;
  margin-top: var(--space-xl);
  overflow: hidden;
}

.press__track {
  display: flex;
  gap: var(--press-gap);
  margin: 0;
  padding: 0;
  list-style: none;
  transition: transform 0.4s ease;
}

.press__item {
  /* Три карточки в ряд; 1fr внутри области колонок 2–4 */
  flex: 0 0 calc((100% - 2 * var(--press-gap)) / 3);
  min-width: 0;
}

.press-card {
  height: 100%;
}

.press-card__link {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
  color: inherit;
  text-decoration: none;
}

.press-card__media {
  border-radius: 12px;
  overflow: hidden;
  aspect-ratio: 16 / 10;
  background: var(--color-card-graphite);
}

.press-card__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.press-card__link:hover .press-card__img {
  transform: scale(1.03);
}

.press-card__placeholder {
  width: 100%;
  height: 100%;
  background:
    radial-gradient(70% 70% at 60% 35%, rgba(31, 80, 254, 0.35), transparent 70%),
    #101828;
}

.press-card__date {
  margin-top: var(--space-xs);
  font-size: 13px;
  color: var(--color-text-body-subtle);
}

.press-card__title {
  margin: 0;
  font-family: var(--font-heading);
  font-weight: 700;
  font-size: 18px;
  line-height: 1.3;
}

/* ---------- Мобильная версия: 3 колонки сетки ---------- */
@media (max-width: 768px) {
  .press {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    --press-gap: var(--space-xs);
  }

  .press__header-aside {
    grid-column: 1 / -1;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    min-height: 0;
    margin-bottom: var(--space-sm);
  }

  .press__nav {
    flex-direction: row;
    align-items: center;
  }

  .press__title {
    grid-column: 1 / -1;
  }

  .press__viewport {
    grid-column: 1 / -1;
  }

  .press__item {
    /* На мобильных видно одну карточку, остальное — свайпом/стрелками */
    flex: 0 0 100%;
  }

  .press__all {
    padding: 10px 20px;
  }
}
</style>
