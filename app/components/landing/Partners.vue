<template>
  <section id="partners" class="landing-section">
    <div class="landing-section__inner">
      <!-- Шапка: Слева заголовок, справа дата -->
      <div class="partners__head">
        <span class="text-label text-heading">Наши партнёры</span>
        <span class="text-label text-heading partners__date">2013-26</span>
      </div>

      <div class="partners__grid">
        <!-- Логотипы -->
        <div
          v-for="(partner, index) in partners"
          :key="partner.name"
          v-reveal
          class="partners__item fade-in"
          :style="{ '--reveal-delay': `\${index * 60}ms` }"
        >
          <img
            :src="partner.logo"
            :alt="partner.name"
            class="partners__logo"
            loading="lazy"
          />
        </div>

        <!-- Кнопка "Все партнёры" -->
        <NuxtLink
          to="/partners"
          v-reveal
          class="partners__item partners__item--all fade-in"
          :style="{ '--reveal-delay': `\${partners.length * 60}ms` }"
        >
          <span class="text-label text-heading">Все партнёры</span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const partners = [
  { name: "Уралсиб", logo: "/img/partners/uralsib.svg" },
  { name: "BSS", logo: "/img/partners/bss.svg" },
  { name: "Газпромбанк Лизинг", logo: "/img/partners/gazprombank-ing.svg" },
  { name: "Газпром нефть", logo: "/img/partners/gazprom-neft.svg" },
  { name: "X5 Group", logo: "/img/partners/x5.svg" },
  { name: "ВТБ", logo: "/img/partners/vtb.svg" },
  { name: "Alfa-Bank", logo: "/img/partners/alfa-bank.svg" },
];
</script>

<style scoped>
.landing-section__inner {
  max-width: 1440px;
  margin: 0 auto;
  padding: var(--space-xl) var(--space-xl);
}

/* --- Шапка --- */
.partners__head {
  display: flex;
  justify-content: space-between; /* Заголовок слева, дата справа */
  align-items: center;
  margin-bottom: var(--space-lg);
}

.partners__date {
  font-weight: 400;
}

/* --- Десктоп: ОДНА СТРОКА (как на первом фото) --- */
@media (min-width: 769px) {
  .partners__grid {
    display: flex;
    flex-wrap: nowrap; /* Строго в одну строку */
    gap: var(--space-md); /* Равномерные отступы между карточками */
    justify-content: center; /* Центрируем всю строку, если она не на 100% */
  }

  .partners__item {
    aspect-ratio: 1 / 1;
    width: 157px;
    height: 115px;
    background: var(--color-bg-white);
    border-radius: var(--space-md);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: var(--space-sm);
    transition:
      transform 0.2s ease,
      box-shadow 0.2s ease;
  }

  .partners__item:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 24px rgba(16, 24, 40, 0.1);
  }

  .partners__logo {
    max-width: 80%;
    max-height: 80%;
    object-fit: contain;
    display: block;
  }

  /* Кнопка на десктопе: просто карточка с текстом */
  .partners__item--all {
    background: transparent;
    border: 1px solid var(--color-border-default);
    cursor: pointer;
    padding: 0;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .partners__item--all:hover {
    border-color: var(--color-text-heading);
    box-shadow: none;
    transform: none;
  }

  .partners__item--all .text-label {
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }
}

/* --- Мобильный: СЕТКА 2 КОЛОНКИ + КНОПКА ВНИЗУ (как на втором фото) --- */
@media (max-width: 768px) {
  .partners__head {
    text-align: center;
    flex-direction: column;
    gap: 12px;
  }

  .partners__date {
    display: none; /* На мобильном дату убираем, чтобы не мешала */
  }

  .partners__grid {
    /* display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: var(--space-md); */
    display: flex;
    gap: var(--space-md);
  }

  .partners__item {
    aspect-ratio: auto; /* Высота под контент */
    width: 100%;
    min-width: 106px;
    min-height: 78px;
    background: var(--color-bg-white);
    border-radius: var(--space-md);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: var(--space-md);
    transition:
      transform 0.2s ease,
      box-shadow 0.2s ease;
  }

  .partners__logo {
    max-width: 100%;
    max-height: 60px; /* Ограничиваем высоту лого на мобильном */
    object-fit: contain;
    display: block;
  }

  /* Кнопка на мобильном: на всю ширину, форма таблетки */
  .partners__item--all {
    grid-column: span 2; /* Растягиваем на 2 колонки */
    background: transparent;
    border: 1px solid var(--color-border-default);
    border-radius: 99px; /* Скругление как на макете */
    padding: var(--space-md);
    height: auto;
    aspect-ratio: auto;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }

  .partners__item--all:hover {
    border-color: var(--color-text-heading);
    box-shadow: none;
    transform: none;
  }

  .partners__item--all .text-label {
    font-size: 16px;
    font-weight: 600;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: var(--color-text-heading);
  }
}
</style>
