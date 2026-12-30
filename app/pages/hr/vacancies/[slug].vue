<template>
  <div class="vacancy-page">
    <HrLandingHeader />

    <!-- Шапка вакансии — на всю ширину -->
    <section class="vacancy-page__hero">
      <UiKitButton variant="ghost" size="lg" @click="goBack">
        <svg class="svg16 icon-arrow-left" aria-hidden="true">
          <use href="#icon-arrow-right" />
        </svg>
        Вернуться
      </UiKitButton>

      <h1 class="vacancy-page__title">Senior Frontend-разработчик (React)</h1>

      <div class="vacancy-page__row">
        <div class="flex gap-8">
          <UiKitTag v-for="tag in tags" :key="tag" variant="brand">
            {{ tag }}
          </UiKitTag>
        </div>
        <div class="flex gap-16">
          <UiKitButton @click="handleApply">Откликнуться</UiKitButton>
          <UiKitButton variant="outline" @click="handleShare">
            Поделиться
          </UiKitButton>
        </div>
      </div>
    </section>

    <!-- Ниже: контент слева, сайдбар справа -->
    <div class="vacancy-page__layout">
      <main class="vacancy-page__main">
        <UiKitVacancyCard />
      </main>
      <UiKitVacancySidebar class="vacancy-page__sidebar" />
    </div>

    <UiKitVacancyBenefits />
  </div>
  <HrLandingForm class="margin-top"/>
  <HrLandingFooter class="mt-120 margin-top-56" />
</template>

<script setup lang="ts">
const router = useRouter();

const goBack = () => {
  if (window.history.state && window.history.state.back) {
    router.back();
  } else {
    router.push("/hr/vacancies");
  }
};

const tags = ["3-6 лет", "Полная занятость", "Москва", "Гибрид"];

const handleApply = () => console.log("Apply clicked");

const handleShare = async () => {
  await navigator.clipboard.writeText(window.location.href);
};
</script>

<style scoped>
.vacancy-page {
  max-width: 1440px;
  padding: 140px var(--space-xl) 0;
  margin: 0 auto;
}

.vacancy-page__hero {
  margin-bottom: 120px;
}

.vacancy-page__title {
  font-family: var(--font-somic);
  font-size: clamp(40px, 4.5vw, 64px);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: var(--color-gray-900);
  margin: 24px 0 40px;
  max-width: 640px;
}

.vacancy-page__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-lg);
  flex-wrap: wrap;
}

/* Контент и сайдбар */
.vacancy-page__layout {
  display: flex;
  gap: 48px;
}

.vacancy-page__main {
  flex: 1;
  min-width: 0;
}

.vacancy-page__sidebar {
  width: 320px;
  flex-shrink: 0;
}

@media (max-width: 1024px) {
  .vacancy-page {
    padding: 96px var(--space-xl) 0;
  }

  .vacancy-page__title {
  margin: 20px 0;
  max-width: 640px;
}

  .vacancy-page__hero {
    margin-bottom: 40px;
  }

  .vacancy-page__layout {
    flex-direction: column;
    gap: 48px;
  }

  .vacancy-page__sidebar {
    width: 100%;
    gap: 12px;
  }

  .vacancy-page__row {
    flex-direction: column;
    align-items: flex-start;
  }

  .margin-top-56 {
    margin-top: 56px;
  }
}
</style>
