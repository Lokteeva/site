<template>
  <section id="why-us" class="why-us mt-120">
    <UiKitHrTitleBlock
      v-reveal
      class="fade-in"
      top-text="Почему выбирают нас"
      title="Больше возможностей"
      subtitle="для твоего развития"
    />

    <div class="why-us__layout mt-64">
      <div class="why-us__list">
        <article
          v-for="item in items"
          :key="item.num"
          v-reveal
          class="why-us__card fade-in"
        >
          <div class="why-us__text">
            <h3 class="why-us__title">{{ item.title }}</h3>
            <p class="why-us__desc">{{ item.desc }}</p>
          </div>

          <span class="why-us__num">{{ item.num }}</span>
        </article>
      </div>

      <div
        v-reveal
        class="why-us__media fade-in"
        :style="{ '--reveal-delay': '150ms' }"
      >
        <img
          src="/image/img/1.jpg"
          alt="Команда Centicore"
          class="why-us__img"
          loading="lazy"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const items = [
  {
    num: "001",
    title: "Профессиональный рост",
    desc: "Развитие экспертизы и освоение новых технологий",
  },
  {
    num: "002",
    title: "Масштабные проекты",
    desc: "Участие в интересных задачах для крупных компаний",
  },
  {
    num: "003",
    title: "Сильное окружение",
    desc: "Обмен опытом с профессионалами",
  },
  {
    num: "006",
    title: "Внутренние возможности",
    desc: "Участие в жизни компании, инициативах и профессиональных сообществах",
  },
];
</script>

<style scoped>
.why-us {
  padding: 0 var(--space-xl);
}

/* ---------- Две колонки: список карточек + фото ---------- */
.why-us__layout {
  display: grid;
  grid-template-columns: 1fr 26%;
  gap: var(--space-sm);
  align-items: stretch;
}

/* ---------- Стопка карточек ---------- */
.why-us__list {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.why-us__card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-xs);
  flex: 1; /* карточки делят высоту колонки поровну, как в макете */
  padding: var(--space-md) var(--space-md);
  background: var(--color-bg-white);
  border-radius: var(--radius-lg);
  box-shadow: 0 2px 12px rgba(16, 24, 40, 0.04);
}

.why-us__text {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.why-us__title {
  font-family: var(--font-onest);
  font-weight: 700;
  font-size: 28px;
  line-height: 1.15;
  letter-spacing: -0.015em;
  color: var(--color-text-heading);
}

.why-us__desc {
  font-family: var(--font-onest);
  font-size: 16px;
  line-height: 1.5;
  color: var(--color-text-body);
}

.why-us__num {
  font-family: var(--font-neo);
  font-size: 16px;
  color: var(--color-bg-brand);
  flex-shrink: 0;
}

/* ---------- Фото справа ---------- */
.why-us__media {
  height: 100%;
  overflow: hidden;
  border-radius: var(--radius-lg);
}

.why-us__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* ---------- Адаптив ---------- */
@media (max-width: 1024px) {
  .why-us__layout {
    grid-template-columns: 1fr;
  }

  .why-us__media {
    order: -1; /* фото сверху, под ним список */
    aspect-ratio: 4 / 3;
    height: auto;
  }

  .why-us__card {
    flex: none;
  }

  .why-us__title {
    font-size: 22px;
  }
}
</style>
