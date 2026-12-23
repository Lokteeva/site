<template>
  <section id="cases" class="landing-section landing-section--alt mt-120">
    <div v-reveal class="landing-section__inner fade-in">
      <UiKitTitleBlock
        top-text="Кейсы"
        title=" Последние кейсы "
        subtitle="наших клиентов"
        description="Нам доверяют компании из различных отраслей бизнеса — от быстрорастущих технологических компаний до крупных корпоративных заказчиков. Мы ценим долгосрочное сотрудничество и стремимся быть надежным технологическим партнером, который помогает клиентам достигать стратегических целей."
        icon="icon-mark-3"
        button-text="Все кейсы"
        button-href="/about"
        button-uppercase
      />

      <div class="cases__body mt-100">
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
              <span class="text-h4 text-heading cases__card-title">{{
                item.title
              }}</span>
              <span class="cases__logo" aria-hidden="true">{{
                item.logo
              }}</span>
            </button>
            <p
              v-if="activeId === item.id"
              class="text-body text-body-subtle cases__card-text"
            >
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

          <UiKitButton variant="icon-white" class="cases__media-arrow">
            <svg class="svg24" aria-hidden="true">
              <use href="#icon-arrow-up" />
            </svg>
          </UiKitButton>
        </figure>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from "vue";

interface CaseItem {
  id: string;
  title: string;
  description: string;
  logo: string;
}

withDefaults(
  defineProps<{
    coverSrc?: string;
    coverAlt?: string;
  }>(),
  {
    coverSrc: "",
    coverAlt: "Скриншот CRM-портала на мониторе",
  },
);

const items: CaseItem[] = [
  {
    id: "gpn-crm",
    title: "CRM портала для ГПН",
    description:
      "Мы заботимся о клиентах, сотрудниках и партнерах, стремясь создавать решения и отношения, основанные на поддержке, доверии и внимании к потребностям каждого",
    logo: "icon-partners-4",
  },
  {
    id: "case-2",
    title: "CRM портала для ГПН",
    description: "Описание кейса и результатов.",
    logo: "ГН",
  },
  {
    id: "case-3",
    title: "CRM портала для ГПН",
    description: "Описание кейса и результатов.",
    logo: "ГН",
  },
  {
    id: "case-4",
    title: "CRM портала для ГПН",
    description: "Описание кейса и результатов.",
    logo: "ГН",
  },
];

// Первый пункт раскрыт, как в макете.
const activeId = ref(items[0]?.id ?? null);
</script>

<style scoped>
.cases__header {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: var(--space-lg);
  align-items: start;
}

.cases__body {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
  gap: var(--space-sm);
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
  font-family: var(--font-onest);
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
  background: url("/image/main/4.png") center / cover no-repeat;
}

@media (max-width: 900px) {
  .cases__body {
    grid-template-columns: 1fr;
  }

  .cases__media {
    min-height: 350px;
  }
}
</style>
