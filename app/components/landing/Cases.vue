<template>
  <section id="cases" class="landing-section landing-section--alt">
    <div v-reveal class="landing-section__inner fade-in">
      <header class="cases__header">
        <div class="cases__header-left">
          <span class="section-label">
            <svg class="section-label__icon" viewBox="0 0 16 16" aria-hidden="true">
              <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.5" />
              <circle cx="8" cy="8" r="2" fill="currentColor" />
            </svg>
            Кейсы
          </span>
          <a href="#" class="btn btn--outline cases__all">Все кейсы</a>
        </div>

        <div class="cases__header-main">
          <h2 class="text-h2 text-heading cases__title">
            Последние кейсы
            <span class="text-body-subtle cases__title-sub">наших клиентов</span>
          </h2>
          <p class="text-body text-body-subtle cases__lead">
            Нам доверяют компании из различных отраслей бизнеса — от быстрорастущих
            технологических компаний до крупных корпоративных заказчиков. Мы ценим
            долгосрочное сотрудничество и стремимся быть надежным технологическим
            партнером, который помогает клиентам достигать стратегических целей.
          </p>
        </div>

        <div class="cases__globe" aria-hidden="true">
          <svg viewBox="0 0 96 96">
            <circle cx="48" cy="48" r="44" fill="none" stroke="currentColor" stroke-width="2" />
            <ellipse cx="48" cy="48" rx="44" ry="18" fill="none" stroke="currentColor" stroke-width="2" />
            <ellipse cx="48" cy="48" rx="18" ry="44" fill="none" stroke="currentColor" stroke-width="2" />
            <path
              d="M60 34l2.2 6.8L69 43l-6.8 2.2L60 52l-2.2-6.8L51 43l6.8-2.2L60 34z"
              fill="#fff"
            />
          </svg>
        </div>
      </header>

      <div class="cases__body">
        <ul class="cases__list">
          <li
            v-for="(item, index) in items"
            :key="item.id"
            class="card cases__card"
            :class="{ 'cases__card--open': activeId === item.id }"
          >
            <button
              type="button"
              class="cases__card-toggle"
              :aria-expanded="activeId === item.id"
              @click="activeId = item.id"
            >
              <span class="text-h4 text-heading cases__card-title">{{ item.title }}</span>
              <span class="cases__logo" aria-hidden="true">{{ item.logo }}</span>
            </button>
            <p v-if="activeId === item.id" class="text-body text-body-subtle cases__card-text">
              {{ item.description }}
            </p>
          </li>
        </ul>

        <figure class="cases__media">
          <img
            v-if="coverSrc"
            :src="coverSrc"
            :alt="coverAlt"
            class="cases__media-img"
            loading="lazy"
          />
          <div v-else class="cases__media-placeholder" aria-hidden="true"></div>
          <button type="button" class="cases__media-arrow" :aria-label="coverAlt">
            <svg viewBox="0 0 16 16">
              <path
                d="M4 12L12 4M6 4h6v6"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
        </figure>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface CaseItem {
  id: string
  title: string
  description: string
  logo: string
}

withDefaults(
  defineProps<{
    coverSrc?: string
    coverAlt?: string
  }>(),
  {
    coverSrc: '',
    coverAlt: 'Скриншот CRM-портала на мониторе'
  }
)

const items: CaseItem[] = [
  {
    id: 'gpn-crm',
    title: 'CRM портала для ГПН',
    description:
      'Мы заботимся о клиентах, сотрудниках и партнерах, стремясь создавать решения и отношения, основанные на поддержке, доверии и внимании к потребностям каждого',
    logo: 'ГН'
  },
  {
    id: 'case-2',
    title: 'CRM портала для ГПН',
    description: 'Описание кейса и результатов.',
    logo: 'ГН'
  },
  {
    id: 'case-3',
    title: 'CRM портала для ГПН',
    description: 'Описание кейса и результатов.',
    logo: 'ГН'
  },
  {
    id: 'case-4',
    title: 'CRM портала для ГПН',
    description: 'Описание кейса и результатов.',
    logo: 'ГН'
  }
]

// Первый пункт раскрыт, как в макете.
const activeId = ref(items[0]?.id ?? null)
</script>

<style scoped>
.cases__header {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: var(--space-lg);
  align-items: start;
}

.cases__header-left {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-lg);
  min-height: 100%;
  justify-content: space-between;
}

/* Метка на светлой секции — в цвет основного текста */
.cases__header :deep(.section-label) {
  color: var(--color-text-heading);
}

.cases__all {
  padding: 14px 32px;
  text-transform: uppercase;
  font-size: 12px;
  letter-spacing: 0.1em;
}

.cases__title {
  margin: 0;
}

.cases__title-sub {
  display: block;
}

.cases__lead {
  margin-top: var(--space-md);
  max-width: 60ch;
  font-size: 15px;
}

.cases__globe {
  width: 96px;
  color: var(--color-bg-brand);
}

.cases__globe svg {
  display: block;
  width: 100%;
  height: auto;
}

.cases__body {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
  gap: var(--space-sm);
  margin-top: var(--space-xl);
  align-items: stretch;
}

.cases__list {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
  margin: 0;
  padding: 0;
  list-style: none;
}

.cases__card {
  border-radius: 16px;
  border-color: transparent;
  padding: var(--space-md) var(--space-md);
  transition: min-height 0.3s ease;
}

.cases__card--open {
  padding-bottom: var(--space-lg);
}

.cases__card-toggle {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-md);
  width: 100%;
  background: none;
  border: 0;
  padding: 0;
  text-align: left;
  cursor: pointer;
  font: inherit;
}

.cases__card-title {
  font-size: 20px;
}

.cases__logo {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  border-radius: 10px;
  background: var(--color-bg-brand);
  color: var(--color-bg-white);
  font-family: var(--font-heading);
  font-size: 12px;
  font-weight: 700;
}

.cases__card-text {
  margin-top: var(--space-sm);
  max-width: 56ch;
  font-size: 15px;
}

.cases__media {
  position: relative;
  margin: 0;
  border-radius: 16px;
  overflow: hidden;
  background: var(--color-gray-900);
  min-height: 480px;
}

.cases__media-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.cases__media-placeholder {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(60% 60% at 70% 40%, rgba(31, 80, 254, 0.25), transparent 70%),
    #17181c;
}

.cases__media-arrow {
  position: absolute;
  top: var(--space-sm);
  right: var(--space-sm);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 0;
  background: var(--color-bg-white);
  color: var(--color-text-heading);
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.cases__media-arrow svg {
  width: 18px;
  height: 18px;
}

.cases__media-arrow:hover {
  background: var(--color-bg-neutral-soft);
}

@media (max-width: 900px) {
  .cases__header {
    grid-template-columns: 1fr;
  }

  .cases__globe {
    display: none;
  }

  .cases__body {
    grid-template-columns: 1fr;
  }

  .cases__media {
    min-height: 320px;
  }
}
</style>
