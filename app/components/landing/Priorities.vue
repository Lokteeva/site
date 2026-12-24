<template>
  <section id="priorities" class="landing-section mt-120">
    <div class="landing-section__inner">
      <UiKitTitleBlock
        top-text="Приоритеты"
        title="Для нас важно"
        icon="icon-mark-4"
        animation="rotate"
      />

      <div class="priorities__list col-span-4 col-start-1">
        <!-- Большая тёмная карточка: заголовок + стрелка сверху, картинка и текст снизу -->
        <div v-reveal class="priorities__card priorities__card--dark fade-in">
          <div class="priorities__dark-head">
            <h3 class="priorities__dark-title">{{ big.title }}</h3>

            <UiKitButton
              variant="icon-white"
              class="priorities__dark-arrow"
              :to="big.href"
            >
              <svg class="svg24" aria-hidden="true">
                <use href="#icon-arrow-up" />
              </svg>
            </UiKitButton>
          </div>

          <img
            :src="big.image"
            alt=""
            class="priorities__dark-img"
            loading="lazy"
            draggable="false"
          />

          <p class="priorities__dark-text">{{ big.text }}</p>
        </div>

        <!-- 4 светлые карточки: заголовок слева, иконка справа, текст ниже -->
        <div
          v-for="(item, i) in items"
          :key="item.title"
          v-reveal
          class="priorities__card priorities__card--light fade-in"
          :style="{ '--reveal-delay': `${(i + 1) * 100}ms` }"
        >
          <div class="priorities__card-head">
            <h3 class="priorities__card-title">{{ item.title }}</h3>

            <img
              :src="item.image"
              alt=""
              class="priorities__card-img"
              loading="lazy"
              draggable="false"
            />
          </div>

          <p class="priorities__card-text">{{ item.text }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface Priority {
  title: string;
  text: string;
  image: string;
  href?: string;
}

const big = {
  title: "Корпоративная ответственность",
  text: "Мы заботимся о клиентах, сотрудниках и партнерах, стремясь создавать решения и отношения, основанные на доверии и понимании потребностей каждого",
  image: "/image/main/5.png",
  href: "/about",
};

const items: Priority[] = [
  {
    title: "Забота",
    text: "Мы заботимся о клиентах, сотрудниках и партнерах, стремясь создавать решения и отношения, основанные на доверии и понимании потребностей каждого.",
    image: "/image/main/6.png",
  },
  {
    title: "Уважение",
    text: "Мы строим взаимоотношения на принципах честности, открытости, доверия к уникальности и ценности участников совместной работы.",
    image: "/image/main/7.png",
  },
  {
    title: "Инновации",
    text: "Мы постоянно ищем новые подходы, технологии и возможности для развития, чтобы создавать современные решения и двигать бизнес вперед в быстро меняющемся мире.",
    image: "/image/main/8.png",
  },
  {
    title: "Тренды разработки",
    text: "Мы следим за развитием отрасли, применяем в современных проектах передовые технологии и подходы, помогая клиентам оставаться конкурентоспособными в быстро меняющемся цифровом мире.",
    image: "/image/main/9.png",
  },
];
</script>

<style scoped>
/* ---------- Сетка: большая карточка на 2 строки слева, 4 карточки справа ---------- */
.priorities__list {
  display: grid;
  grid-template-columns: 1.8fr 1fr 1fr;
  grid-template-rows: auto auto;
  gap: var(--space-sm);
  margin-top: var(--space-lg);
}

/* ---------- Общая карточка ---------- */
.priorities__card {
  border-radius: var(--radius-lg);
  padding: var(--space-md);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: transform 3s ease-in;
}

.priorities__card:hover {
  transform: scale(1.03) !important;
}

/* ---------- Большая тёмная карточка ---------- */
.priorities__card--dark {
  grid-column: 1 / 2;
  grid-row: 1 / 3;
  position: relative;
  padding: var(--space-lg);
  color: var(--color-bg-white);
  background:
    radial-gradient(
      120% 90% at 85% 15%,
      rgba(37, 80, 250, 0.55),
      transparent 60%
    ),
    #04060f;
}

.priorities__dark-head {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-md);
}

.priorities__dark-title {
  font-family: var(--font-somic);
  font-weight: 600;
  font-size: clamp(24px, 2.4vw, 32px);
  line-height: 1.15;
  letter-spacing: -0.015em;
}

.priorities__dark-arrow {
  flex-shrink: 0;
}

/* Картинка кристаллов: прижата к правому нижнему углу, без паддинга */
.priorities__dark-img {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 75%;
  max-width: 320px;
  pointer-events: none;
  user-select: none;
}

.priorities__dark-text {
  position: relative;
  z-index: 1;
  margin-top: auto;
  padding-top: var(--space-xl);
  max-width: 320px;
  font-family: var(--font-onest);
  font-size: 16px;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.85);
}

/* ---------- Светлая карточка ---------- */
.priorities__card--light {
  background: var(--color-bg-white);
  box-shadow: 0 2px 12px rgba(16, 24, 40, 0.04);
}

.priorities__card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-sm);
}

.priorities__card-title {
  font-family: var(--font-somic);
  font-weight: 600;
  font-size: 24px;
  line-height: 1.15;
  letter-spacing: -0.015em;
  color: var(--color-text-heading);
  width: 70%;
}

.priorities__card-img {
  position: absolute;
  right: 0;
  top: 0;
  width: 40%;
}

.priorities__card-text {
  margin-top: var(--space-md);
  font-family: var(--font-onest);
  font-size: 16px;
  line-height: 1.5;
  color: var(--color-text-body-subtle);
}

/* ---------- Адаптив: одна колонка, тёмная карточка первой ---------- */
@media (max-width: 1024px) {
  .priorities__list {
    grid-template-columns: 1fr;
    grid-template-rows: auto;
  }

  .priorities__card--dark {
    grid-column: auto;
    grid-row: auto;
    padding: var(--space-md);
    min-height: 320px;
  }

  .priorities__dark-title {
    font-size: clamp(24px, 6vw, 32px);
  }

  .priorities__dark-img {
    width: 60%;
    max-width: 220px;
  }

  .priorities__dark-text {
    max-width: none;
    padding-top: var(--space-lg);
  }

  .priorities__card-title {
    font-size: 20px;
  }

  .priorities__card-img {
    width: 28%;
    max-width: 72px;
  }

  .priorities__card-text {
    margin-top: var(--space-sm);
    font-size: 14px;
  }
}
</style>
