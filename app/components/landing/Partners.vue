<template>
  <section id="partners" class="landing-section">
    <div class="landing-section__inner">
      <div class="partners__head">
        <span class="text-somic-16 fw600 text-heading">Наши партнёры</span>
        <span class="section-label text-heading partners__date">2013-26</span>
      </div>

      <div class="partners__row">
        <div class="partners__grid">
          <div
            v-for="(partner, index) in partners"
            :key="partner.name"
            v-reveal
            class="partners__item fade-in"
            :style="{ '--reveal-delay': `${index * 60}ms` }"
          >
            <svg
              class="partners__logo"
              :role="`img`"
              :aria-label="partner.name"
            >
              <use :href="`#icon-${partner.icon}`" />
            </svg>
          </div>
        </div>

        <NuxtLink
          v-reveal
          to="/partners"
          class="partners__all fade-in"
          :style="{ '--reveal-delay': `${partners.length * 60}ms` }"
        >
          <span class="partners__all-label">Все партнёры</span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const partners = [
  { name: "Уралсиб", icon: "partners-1" },
  { name: "BSS", icon: "partners-2" },
  { name: "Газпромбанк Лизинг", icon: "partners-3" },
  { name: "Газпром нефть", icon: "partners-4" },
  { name: "X5 Group", icon: "partners-5" },
  { name: "ВТБ", icon: "partners-6" },
  { name: "Alfa-Bank", icon: "partners-7" },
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
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-lg);
}

/* Дата на второй линии разметки */
.partners__date {
  position: absolute;
  left: calc(100% / var(--grid-cols));
  top: 50%;
  transform: translateY(-50%);
  font-weight: 400;
  font-size: 16px;
}

/* ---------- Десктоп: один ряд из 8 элементов ---------- */
.partners__row {
  display: flex;
  gap: var(--space-md);
  align-items: stretch;
}

/* грид растворяется: карточки и кнопка — прямые дети ряда */
.partners__grid {
  display: contents;
}

.partners__item {
  /* 12.5% минус один гэп: восемь элементов + 7 гэпов дают ровно 100% ряда */
  flex: 0 0 calc(12.5% - var(--space-md));
  min-width: 0;
  aspect-ratio: 157 / 115;
  background: var(--color-bg-white);
  border-radius: var(--radius-xl);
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

.partners__all {
  flex: 0 0 12.5%;
  min-width: 0;
  background: transparent;
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-xl);
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 0;
  text-decoration: none;
  cursor: pointer;
}

.partners__all:hover {
  border-color: var(--color-text-heading);
}

.partners__all-label {
  font-family: var(--font-onest);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--color-text-heading);
  white-space: nowrap;
}

/* ---------- Мобилка: скролл-ряд карточек + таблетка снизу ---------- */
@media (max-width: 1024px) {
  .partners__head {
    gap: var(--space-md);
  }

  .partners__date {
    position: static;
    transform: none;
  }

  /* обёртка — просто блок: ряд и кнопка друг под другом */
  .partners__row {
    display: block;
  }

  /* скроллится только ряд карточек */
  .partners__grid {
    display: flex;
    gap: var(--space-md);

    overflow-x: auto;
    scroll-snap-type: x proximity;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
  }

  .partners__grid::-webkit-scrollbar {
    display: none;
  }

  .partners__item {
    flex: 0 0 106px;
    min-height: 78px;
  }

  .partners__logo {
    max-width: 100%;
    max-height: 60px;
  }

  /* кнопка-таблетка: на всю ширину, под рядом, вне скролла */
  .partners__all {
    margin-right: 0; /* отменяем десктопный вынос за край */
    width: 100%;
    min-height: 56px;
    margin-top: var(--space-lg);
    border-radius: var(--radius-pill);
  }

  .partners__all-label {
    font-size: 16px;
  }
}
</style>
