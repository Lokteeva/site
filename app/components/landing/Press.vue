<template>
  <section id="press" class="landing-section landing-section--alt mt-120">
    <div v-reveal class="landing-section__inner fade-in">
      <UiKitTitleBlock
        top-text="О нас пишут"
        title="Новости "
        subtitle="компании"
      />

      <div class="press-wrapper">
        <!-- Левая колонка: навигация по центру высоты карточек -->
        <div v-reveal class="press__aside fade-in">
          <div class="press__nav">
            <UiKitButton variant="outline" uppercase class="press__nav-all">
              Все новости
            </UiKitButton>

            <div class="flex gap-8">
              <UiKitButton
                variant="icon-white"
                class="press__nav-arrow"
                :class="{ 'press__nav-arrow--disabled': page === 0 }"
                aria-label="Предыдущая страница"
                @click="prevPage"
              >
                <svg class="svg24 icon-arrow-left" aria-hidden="true">
                  <use href="#icon-arrow-right" />
                </svg>
              </UiKitButton>

              <UiKitButton
                variant="icon-white"
                class="press__nav-arrow"
                :class="{
                  'press__nav-arrow--disabled': page === totalPages - 1,
                }"
                aria-label="Следующая страница"
                @click="nextPage"
              >
                <svg class="svg24" aria-hidden="true">
                  <use href="#icon-arrow-right" />
                </svg>
              </UiKitButton>
            </div>
          </div>
        </div>

        <!-- Правая колонка: карточки новостей -->
        <div
          v-reveal
          class="press__main fade-in"
          :style="{ '--reveal-delay': '100ms' }"
        >
          <article
            v-for="(item, index) in visibleNews"
            :key="`${page}-${item.id}`"
            v-reveal
            class="press__card fade-in"
            :style="{ '--reveal-delay': `\${(index + 1) * 100}ms` }"
          >
            <NuxtLink :to="item.link" class="press__card-link">
              <div class="press__card-media">
                <img
                  :src="item.image"
                  :alt="item.title"
                  class="press__card-img"
                  loading="lazy"
                />
              </div>

              <div class="press__card-body">
                <time
                  class="press__card-date text-somic-16"
                  :datetime="item.dateIso"
                >
                  {{ item.date }}
                </time>

                <h3 class="press__card-title">{{ item.title }}</h3>
              </div>
            </NuxtLink>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface NewsItem {
  id: number;
  date: string;
  dateIso: string;
  title: string;
  image: string;
  link: string;
}

const news: NewsItem[] = [
  {
    id: 1,
    date: "22-23 мая, 2026",
    dateIso: "2026-05-22",
    title: "Centicore Group заняла 2 место в премии CX WORLD AWARDS",
    image: "/image/img/news1.png",
    link: "/press/1",
  },
  {
    id: 2,
    date: "22-23 мая, 2026",
    dateIso: "2026-05-22",
    title: "Centicore Group на конференции Analyst Days 2026",
    image: "/image/img/news2.jpg",
    link: "/press/2",
  },
  {
    id: 3,
    date: "22-23 мая, 2026",
    dateIso: "2026-05-22",
    title: "Centicore Group заняла 2 место в премии CX WORLD AWARDS",
    image: "/image/img/news1.png",
    link: "/press/3",
  },
  {
    id: 4,
    date: "14 мая, 2026",
    dateIso: "2026-05-14",
    title: "Выступили на конференции по клиентскому опыту",
    image: "/image/img/news4.png",
    link: "/press/4",
  },
  {
    id: 5,
    date: "02 мая, 2026",
    dateIso: "2026-05-02",
    title: "Подвели итоги квартала и поделились планами",
    image: "/image/img/news5.png",
    link: "/press/5",
  },
  {
    id: 6,
    date: "18 апреля, 2026",
    dateIso: "2026-04-18",
    title: "Запустили новый сервис для клиентов компании",
    image: "/image/img/news6.png",
    link: "/press/6",
  },
  {
    id: 7,
    date: "05 апреля, 2026",
    dateIso: "2026-04-05",
    title: "Centicore Group вошла в рейтинг ИТ-компаний",
    image: "/image/img/news7.png",
    link: "/press/7",
  },
  {
    id: 8,
    date: "21 марта, 2026",
    dateIso: "2026-03-21",
    title: "Открыли новый офис разработки",
    image: "/image/img/news8.png",
    link: "/press/8",
  },
  {
    id: 9,
    date: "10 марта, 2026",
    dateIso: "2026-03-10",
    title: "Провели ежегодную конференцию для партнёров",
    image: "/image/img/news9.png",
    link: "/press/9",
  },
];

const isMobile = ref(false);

if (typeof window !== "undefined") {
  const mq = window.matchMedia("(max-width: 1024px)");
  isMobile.value = mq.matches;
  mq.addEventListener("change", (e) => {
    isMobile.value = e.matches;
  });
}

const perPage = computed(() => (isMobile.value ? 1 : 3));
const page = ref(0);
const totalPages = computed(() =>
  Math.max(1, Math.ceil(news.length / perPage.value)),
);
const visibleNews = computed(() =>
  news.slice(
    page.value * perPage.value,
    page.value * perPage.value + perPage.value,
  ),
);

watch(perPage, () => {
  if (page.value > totalPages.value - 1) page.value = 0;
});

function prevPage() {
  if (page.value > 0) page.value--;
}

function nextPage() {
  if (page.value < totalPages.value - 1) page.value++;
}
</script>

<style scoped>
.press-wrapper {
  display: grid;
  grid-template-columns: repeat(var(--grid-cols), minmax(0, 1fr));
  align-items: stretch;
  margin-top: 80px;
  gap: 40px;
}

/* Левая колонка: навигация по центру высоты карточек */
.press__aside {
  grid-column: 1 / 2;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100%;
}

.press__nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  /* justify-content: center; */
  gap: 8px;
}

.press__nav-arrow--disabled {
  opacity: 0.5;
  pointer-events: none;
}

.icon-arrow-left {
  transform: rotate(180deg);
}

/* Правая колонка: карточки в ряд, одинаковой высоты */
.press__main {
  grid-column: 2 / -1;
  display: grid;
  grid-template-columns: subgrid;
  column-gap: 10px;
  align-items: stretch; /* Ключевое: растягивает карточки на всю высоту ряда */
}

@supports not (grid-template-columns: subgrid) {
  .press__main {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

/* Карточка: занимает всю высоту ячейки */
.press__card {
  background: transparent;
  display: flex;
  flex-direction: column;
  position: relative;
  height: 100%;
}

.press__card-link {
  display: flex;
  flex-direction: column;
  height: 100%;
  color: inherit;
  text-decoration: none;
}

/* Фото: фиксированные пропорции, одинаковая высота */
.press__card-media {
  border-radius: 12px;
  overflow: hidden;
  aspect-ratio: 380 / 205; /* Пропорции из макета */
  flex-shrink: 0;
}

.press__card-img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.press__card-link:hover .press__card-img {
  transform: scale(1.04);
}

/* Текст: прижимаем к низу, чтобы красная линия была по нижнему краю */
.press__card-body {
  padding-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: auto; /* Ключевое: прижимает блок к низу карточки */
}

.press__card-date {
  color: var(--color-text-secondary);
}

.press__card-title {
  font-family: var(--font-somic);
  font-size: 24px;
  line-height: 1.25;
  font-weight: 600;
  color: var(--color-text-heading);
  margin: 0;
}

@media (max-width: 1024px) {
  .landing-section {
    padding-top: 32px;
  }

  .press-wrapper {
    gap: 0;
    margin-top: 24px;
  }

  .press__aside {
    grid-column: 1 / -1;
    height: auto;
    justify-content: flex-start;
    padding-bottom: 24px;
  }

  .press__nav {
    justify-content: space-between;
    width: 100%;
  }

  .press__main {
    grid-column: 1 / -1;
    grid-template-columns: 1fr;
    row-gap: 24px;
  }

  .press__card.fade-in {
    animation: none;
    opacity: 1;
    transform: none;
    transition: none;
  }

  .press__main {
    align-items: start;
  }

  .press__card-body {
    margin-top: 0;
  }
}

@media (max-width: 1357px) and (min-width: 1025px) {
  .press-wrapper {
    gap: 24px;
  }

  .press__aside {
    grid-column: 1 / -1;
    height: auto;
    justify-content: flex-start;
  }

  .press__nav {
    justify-content: space-between;
    width: 100%;
  }

  .press__main {
    grid-column: 1 / -1;
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .career__card.fade-in {
    animation: none;
    opacity: 1;
    transform: none;
    transition: none;
  }
}

@media (min-width: 1025px) {
  .press__card-title {
    font-size: clamp(22px, 1.4vw, 28px);
  }
}
</style>
