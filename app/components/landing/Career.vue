<template>
  <section id="career" class="landing-section landing-section--alt mt-120">
    <div v-reveal class="landing-section__inner fade-in">
      <UiKitTitleBlock
        top-text="Карьера"
        title="Люди "
        subtitle="— главный капитал компании"
        description="Мы верим в то, что сильная компания строится не за счет контроля, а вокруг доверия, компетентности и совместного развития."
        icon="icon-mark-5"
        animation="rotate"
        button-text="Карьера Centicore"
        button-href="/about"
        button-uppercase
      />

      <div class="career__button mt-24">
            <UiKitButton variant="outline" uppercase class="career__nav-all">
              Карьера Centicore
              <svg class="svg24" aria-hidden="true">
                <use href="#icon-arrow-up" />
              </svg>
            </UiKitButton>
      </div>

      <div
        ref="videoBoxEl"
        class="video mt-64"
        :class="{ 'is-playing': playing }"
        @click="start"
      >
        <div class="video__corners" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>

        <video
          v-if="playing"
          ref="videoEl"
          class="video__player"
          :src="videoSrc"
          autoplay
          controls
          playsinline
          preload="auto"
        />

        <template v-else>
          <img
            :src="poster"
            alt="Видео о компании"
            class="video__poster"
            loading="lazy"
          />
          <div class="video__shade" />

          <button type="button" class="video__play" aria-label="Смотреть видео">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9.5 7.5v9l7-4.5z" />
            </svg>
          </button>
        </template>
      </div>

      <div class="career-wrapper">
        <div v-reveal class="career__aside fade-in">
          <div class="career__counter text-somic-16 fw600">
            <span>Сейчас открыто:</span>
            <span class="career__counter-value">{{ vacanciesLabel }}</span>
          </div>

          <div class="career__nav">
            <UiKitButton variant="outline" uppercase class="career__nav-all">
              Все вакансии
              <svg class="svg24" aria-hidden="true">
                <use href="#icon-arrow-up" />
              </svg>
            </UiKitButton>

            <div class="flex gap-8">
              <UiKitButton
                variant="icon-white"
                class="career__nav-arrow"
                :class="{ 'career__nav-arrow--disabled': page === 0 }"
                aria-label="Предыдущая страница"
                @click="prevPage"
              >
                <svg class="svg24 icon-arrow-left" aria-hidden="true">
                  <use href="#icon-arrow-right" />
                </svg>
              </UiKitButton>

              <UiKitButton
                variant="icon-white"
                class="career__nav-arrow"
                :class="{
                  'career__nav-arrow--disabled': page === totalPages - 1,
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

        <div
          v-reveal
          class="career__main fade-in"
          :style="{ '--reveal-delay': '100ms' }"
        >
          <article
            v-for="(item, index) in visibleJobs"
            :key="`${page}-${item.id}`"
            v-reveal
            class="career__card fade-in"
            :style="{ '--reveal-delay': `${(index + 1) * 100}ms` }"
          >
            <div class="career__card-header">
              <h3 class="career__card-title">{{ item.title }}</h3>

              <UiKitButton variant="icon-white" class="career__card-arrow">
                <svg class="svg24" aria-hidden="true">
                  <use href="#icon-arrow-up" />
                </svg>
              </UiKitButton>
            </div>

            <div class="career__card-details">
              <div
                v-for="detail in item.details"
                :key="detail.label"
                class="career__card-row"
              >
                <span class="text-somic-16 text-body-subtle">
                  {{ detail.label }}:
                </span>
                <span class="text-somic-16 career__detail-value fw600">
                  {{ detail.value }}
                </span>
              </div>
            </div>

            <div class="career__card-tags">
              <UiKitTag variant="grey" v-for="tag in item.tags" :key="tag">
                {{ tag }}
              </UiKitTag>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
/** Придёт с бэка: прямая ссылка на mp4/webm */
const videoSrc = ref(
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4", // тестовое видео для вёрстки
);
const poster = "/image/bg/video.jpg";

const playing = ref(false);
const videoEl = ref<HTMLVideoElement | null>(null);

function start() {
  if (!playing.value) playing.value = true;
}

onBeforeUnmount(() => {
  videoEl.value?.pause();
});

// ---------- Вакансии ----------
interface Vacancy {
  id: number;
  title: string;
  details: { label: string; value: string }[];
  tags: string[];
}

const jobs: Vacancy[] = [
  {
    id: 1,
    title: "Android-разработчик",
    details: [
      { label: "Опыт", value: "от 3 лет" },
      { label: "График", value: "Полная занятость" },
      { label: "Локация", value: "Удалённо" },
    ],
    tags: ["Android SDK", "Clean Architecture"],
  },
  {
    id: 2,
    title: "Системный аналитик",
    details: [
      { label: "Опыт", value: "от 3 лет" },
      { label: "Уровень", value: "Middle / Middle+" },
      { label: "Формат работы", value: "Удалённо, РФ / РБ" },
    ],
    tags: ["BPMN", "UML", "Agile"],
  },
  {
    id: 3,
    title: "Frontend-разработчик",
    details: [
      { label: "Опыт", value: "от 2 лет" },
      { label: "Уровень", value: "Middle / Senior" },
      { label: "Формат работы", value: "Гибрид, Москва" },
    ],
    tags: ["Vue 3", "TypeScript", "Nuxt"],
  },
  {
    id: 4,
    title: "Backend-разработчик",
    details: [
      { label: "Опыт", value: "от 3 лет" },
      { label: "Уровень", value: "Middle+" },
      { label: "Формат работы", value: "Удалённо" },
    ],
    tags: ["Java", "Kafka", "PostgreSQL"],
  },
  {
    id: 5,
    title: "DevOps-инженер",
    details: [
      { label: "Опыт", value: "от 4 лет" },
      { label: "График", value: "Полная занятость" },
      { label: "Локация", value: "Удалённо, РФ" },
    ],
    tags: ["Kubernetes", "CI/CD", "Terraform"],
  },
  {
    id: 6,
    title: "UI/UX-дизайнер",
    details: [
      { label: "Опыт", value: "от 2 лет" },
      { label: "Уровень", value: "Middle" },
      { label: "Формат работы", value: "Гибрид, Москва" },
    ],
    tags: ["Figma", "Design System"],
  },
  {
    id: 7,
    title: "QA-инженер",
    details: [
      { label: "Опыт", value: "от 2 лет" },
      { label: "Уровень", value: "Middle" },
      { label: "Формат работы", value: "Удалённо" },
    ],
    tags: ["Playwright", "API-тесты"],
  },
  {
    id: 8,
    title: "Project-менеджер",
    details: [
      { label: "Опыт", value: "от 3 лет" },
      { label: "Уровень", value: "Middle / Senior" },
      { label: "Формат работы", value: "Гибрид, Москва" },
    ],
    tags: ["Agile", "Scrum", "Jira"],
  },
  {
    id: 9,
    title: "Data-инженер",
    details: [
      { label: "Опыт", value: "от 3 лет" },
      { label: "Уровень", value: "Middle+" },
      { label: "Формат работы", value: "Удалённо, РФ / РБ" },
    ],
    tags: ["Python", "Airflow", "ClickHouse"],
  },
];

// Количество карточек на странице: 1 на мобиле, 3 на десктопе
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
  Math.max(1, Math.ceil(jobs.length / perPage.value)),
);
const visibleJobs = computed(() =>
  jobs.slice(
    page.value * perPage.value,
    page.value * perPage.value + perPage.value,
  ),
);

// Общее число открытых вакансий — заглушка под макет, потом придёт с бэка
const totalVacancies = ref(32);

const vacanciesLabel = computed(
  () => `${totalVacancies.value} ${pluralVacancies(totalVacancies.value)}`,
);

function pluralVacancies(n: number) {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return "вакансия";
  if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return "вакансии";
  return "вакансий";
}

// если после смены брейкпоинта текущая страница стала лишней — сбрасываем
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
.career-wrapper {
  display: grid;
  grid-template-columns: repeat(var(--grid-cols), minmax(0, 1fr));
  align-items: stretch;
  margin-top: 100px;
  gap: 40px;
}

.career__button {
  display: none;
}

.career__aside {
  grid-column: 1 / 2;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 140px;
  height: 100%;
}

.career__counter {
  display: flex;
  flex-direction: column;
}

/* Цвет для счётчика вакансий */
.career__counter-value {
  color: var(--color-bg-brand);
}

.career__nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.career__nav-arrow--disabled {
  opacity: 0.5;
  pointer-events: none;
}

.icon-arrow-left {
  transform: rotate(180deg);
}

.career__main {
  grid-column: 2 / -1;
  display: grid;
  grid-template-columns: subgrid;
  column-gap: 10px;
  height: 100%;
}

@supports not (grid-template-columns: subgrid) {
  .career__main {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.career__card {
  background: var(--color-bg-white);
  border-radius: var(--radius-lg);
  padding: 16px;
  display: flex;
  flex-direction: column;
  height: 100%;
  position: relative;
  overflow: hidden;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

@media (min-width: 1025px) {
  .career__card {
    padding: 24px;
  }
}

.career__card:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 32px rgba(16, 24, 40, 0.1);
}

.career__card-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-md);
  color: var(--color-gray-900);
}

.career__card-title {
  flex: 1 1 auto;
  min-width: 0;
  white-space: normal;
  word-break: break-word;
  overflow-wrap: break-word;
  font-family: var(--font-somic);
  font-size: clamp(20px, 1vw, 32px);
  line-height: 1.2;
}

.career__card-arrow {
  flex-shrink: 0;
  color: var(--color-gray-900);
}

.career__card-details {
  margin-top: var(--space-md);
  display: flex;
  flex-direction: column;
  row-gap: 8px;
}

.career__card-row {
  display: block;
  font-size: 14px;
  line-height: 1.5;
  color: var(--color-gray-700);
}

/* ГЛАВНОЕ: цвет значений деталей (от 3 лет, Удалённо и т.п.) */
.career__detail-value {
  color: var(--color-bg-brand);
}

.career__card-tags {
  margin-top: auto;
  padding-top: var(--space-lg);
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
}

@media (max-width: 1024px) {
  .career-wrapper {
    gap: 0;
    margin-top: 36px !important;
  }

  .career__button {
    display: block;
  }

  .career__aside {
    display: flex;
    grid-column: 1 / -1;
    height: auto;
    gap: 16px;
    justify-content: flex-start;
  }

  .career__nav {
    justify-content: space-between;
  }

  .career__main {
    grid-column: 1 / -1;
    grid-template-columns: 1fr;
    row-gap: 10px;
    margin-top: 24px;
  }

  /* Карусель на мобиле: без анимации появления снизу при листании */
  .career__card.fade-in {
    animation: none;
    opacity: 1;
    transform: none;
    transition: none;
  }
}

@media (max-width: 600px) {
  .career__card {
    padding: 16px;
  }

  .career__card-title {
    font-size: 24px;
  }
}

.video {
  position: relative;
  width: 100%;
  aspect-ratio: 2 / 1;
  border-radius: 25px;
  overflow: hidden;
  cursor: pointer;
  background: var(--color-gray-900);
}

.video.is-playing {
  cursor: default;
}

.video__poster {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.video__shade {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgb(28 60 150 / 0.55),
    rgb(20 30 90 / 0.55)
  );
  pointer-events: none;
}

.video__play {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 76px;
  height: 76px;
  border: 0;
  border-radius: 50%;
  background: var(--color-bg-white);
  display: grid;
  place-items: center;
  cursor: pointer;
  transition:
    box-shadow 0.2s ease,
    transform 0.2s ease;
}

.video__play:hover {
  box-shadow: 0 8px 24px rgb(16 24 40 / 0.18);
  transform: translate(-50%, -50%) scale(1.05);
}

.video__play svg {
  width: 70px;
  height: 70px;
  fill: var(--color-gray-900);
  margin-left: 3px;
}

.video__player {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.video__corners {
  position: absolute;
  inset: 0;
  z-index: 3;
  pointer-events: none;
}

.video__corners span {
  position: absolute;
  width: 8px;
  height: 8px;
  border: 3px solid var(--color-bg-white);
}

.video__corners span:nth-child(1) {
  top: 16px;
  left: 16px;
  border-right: none;
  border-bottom: none;
  border-top-left-radius: 10px;
}

.video__corners span:nth-child(2) {
  top: 16px;
  right: 16px;
  border-left: none;
  border-bottom: none;
  border-top-right-radius: 10px;
}

.video__corners span:nth-child(3) {
  bottom: 16px;
  left: 16px;
  border-right: none;
  border-top: none;
  border-bottom-left-radius: 10px;
}

.video__corners span:nth-child(4) {
  bottom: 16px;
  right: 16px;
  border-left: none;
  border-top: none;
  border-bottom-right-radius: 10px;
}

@media (max-width: 1357px) and (min-width: 1025px) {
  .career-wrapper {
    gap: 0;
    margin-top: 64px;
  }

  .career__aside {
    grid-column: 1 / -1;
    height: auto;
    justify-content: flex-start;
    gap: 20px;
  }

  .career__nav {
    justify-content: space-between;
    width: 100%;
  }

  .career__main {
    grid-column: 1 / -1;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    column-gap: 10px;
    margin-top: 24px;
  }

  .career__card.fade-in {
    animation: none;
    opacity: 1;
    transform: none;
    transition: none;
  }
}
</style>
