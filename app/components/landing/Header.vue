<template>
  <header class="header">
    <div class="header__container">
      <svg width="172" class="header__logo-svg" aria-hidden="true">
        <use href="#icon-logo" />
      </svg>
      <p class="header__tagline">
        Мы строим успешное цифровое<span class="header__tagline-accent"
          >будущее</span
        >компаний
      </p>

      <div class="flex gap-8">
        <span class="gap-4 text-somic-16 header__ru">
          RU
          <svg class="svg16" aria-hidden="true">
            <use href="#icon-down" />
          </svg>
        </span>
        <UiKitButton
          variant="dark"
          size="lg"
          uppercase
          to="/hr/vacancies"
          class="header__button"
        >
          Отправить заявку
          <svg class="svg24" aria-hidden="true">
            <use href="#icon-arrow-up" />
          </svg>
        </UiKitButton>
        <UiKitButton
          class="header__burger"
          variant="dark-icon"
          size="lg"
          :aria-label="menuOpen ? 'Закрыть меню' : 'Открыть меню'"
          :aria-expanded="menuOpen"
          @click="menuOpen = !menuOpen"
        >
          <svg v-if="!menuOpen" class="svg32" aria-hidden="true">
            <use href="#icon-menu-2" />
          </svg>
          <svg v-else class="svg18" aria-hidden="true">
            <use href="#icon-x" />
          </svg>
        </UiKitButton>
      </div>
    </div>
  </header>

  <!-- Полноэкранное меню — телепортируем в body, чтобы fixed не ограничивался хедером -->
  <Teleport to="body">
    <Transition name="menu">
      <div v-if="menuOpen" class="menu" role="dialog" aria-modal="true">
        <div class="menu__inner">
          <nav class="menu__nav">
            <NuxtLink to="/hr" class="menu__item" @click="close">
              Главная
            </NuxtLink>

            <div class="menu__section">
              <button
                class="menu__item menu__item--toggle"
                :aria-expanded="openSection === 'about'"
                @click="toggleSection('about')"
              >
                О компании
                <svg
                  class="menu__chevron"
                  :class="{ 'menu__chevron--open': openSection === 'about' }"
                  aria-hidden="true"
                >
                  <use href="#icon-down" />
                </svg>
              </button>
              <div v-show="openSection === 'about'" class="menu__sublist">
                <a href="#about" class="menu__sublink" @click="close"
                  >Наша компания</a
                >
                <a href="#principles" class="menu__sublink" @click="close"
                  >Ценности</a
                >
                <a href="#care" class="menu__sublink" @click="close"
                  >Работа и жизнь</a
                >
              </div>
            </div>

            <div class="menu__section">
              <button
                class="menu__item menu__item--toggle"
                :aria-expanded="openSection === 'career'"
                @click="toggleSection('career')"
              >
                Карьера
                <svg
                  class="menu__chevron"
                  :class="{ 'menu__chevron--open': openSection === 'career' }"
                  aria-hidden="true"
                >
                  <use href="#icon-down" />
                </svg>
              </button>
              <div v-show="openSection === 'career'" class="menu__sublist">
                <a href="#vacancies" class="menu__sublink" @click="close"
                  >Вакансии</a
                >
                <a href="#form" class="menu__sublink" @click="close"
                  >Отправить резюме</a
                >
              </div>
            </div>

            <a href="#outside" class="menu__item" @click="close">События</a>

            <a href="#footer" class="menu__item" @click="close"
              >Cenricore Group</a
            >
          </nav>

          <div class="menu__footer">
            <a href="tel:+74951616111" class="menu__phone"
              >+7 (495) 161-61-11</a
            >
            <a href="mailto:hq@centicore.ru" class="menu__email mb-24">
              hq@centicore.ru
            </a>
            <UiKitButton
              variant="dark"
              size="lg"
              uppercase
              to="/hr/vacancies"
              class="header__button-footer"
            >
              Отправить заявку
              <svg class="svg24" aria-hidden="true">
                <use href="#icon-arrow-up" />
              </svg>
            </UiKitButton>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
const menuOpen = ref(false);
const openSection = ref<"about" | "career" | null>(null);

function toggleSection(name: "about" | "career") {
  openSection.value = openSection.value === name ? null : name;
}

function close() {
  menuOpen.value = false;
}

// блокируем скролл страницы, пока меню открыто
watch(menuOpen, (open) => {
  document.body.style.overflow = open ? "hidden" : "";
});

// закрытие по Escape
function onKeydown(e: KeyboardEvent) {
  if (e.key === "Escape") close();
}

onMounted(() => window.addEventListener("keydown", onKeydown));

onBeforeUnmount(() => {
  window.removeEventListener("keydown", onKeydown);
  document.body.style.overflow = "";
});
</script>

<style scoped>
.header {
  position: fixed;
  top: var(--space-sm);
  left: var(--space-xl);
  right: var(--space-xl);
  margin-inline: auto;
  max-width: calc(1440px - 2 * var(--space-xl));
  margin: 0 auto;
  z-index: 100;
  background: rgba(255, 255, 255, 0.1);

  border-radius: var(--radius-pill);
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
}

.header::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-radius: inherit;
}

.header__logo-svg {
  max-height: 48px;
  margin-left: 8px;
}

.header__container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  margin: 0 auto;
  padding: 12px;
  gap: 16px;
}

.header__ru {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
}

.header__tagline {
  margin: 0;
  font-family: var(--font-somic);
  font-size: clamp(18px, 1vw, 24px);
  color: var(--color-text-heading);
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  column-gap: 8px;
}

.header__tagline-accent {
  color: var(--color-bg-brand);
}

/* ---------- Мобильное меню ---------- */
.menu {
  position: fixed;
  inset: 0;
  z-index: 90;
  background: var(--color-bg);
  overflow-y: auto;
}

.menu__inner {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 100%;
  padding: 120px 16px 24px;
}

.menu__nav {
  display: flex;
  flex-direction: column;
}

.header__button {
  min-width: 256px;
}

.menu__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 20px 0;
  border: none;
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
  background: none;
  font-family: var(--font-somic);
  font-size: 24px;
  font-weight: 700;
  line-height: 1.2;
  color: var(--color-gray-900);
  text-decoration: none;
  text-align: left;
  cursor: pointer;
}

.menu__chevron {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
  transition: transform 0.25s ease;
}

.menu__chevron--open {
  transform: rotate(180deg);
}

.menu__sublist {
  display: flex;
  flex-direction: column;
  padding: 4px 0 16px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
}

.menu__sublink {
  padding: 10px 0;
  font-family: var(--font-somic);
  font-size: 16px;
  color: var(--color-card-graphite);
  text-decoration: none;
}

.menu__footer {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 40px;
}

.menu__phone {
  font-family: var(--font-somic);
  font-size: 22px;
  font-weight: 700;
  color: var(--color-gray-900);
  text-decoration: none;
}

.menu__email {
  font-family: var(--font-somic);
  font-size: 16px;
  color: var(--color-card-graphite);
  text-decoration: none;
}

.menu__cta {
  margin-top: 20px;
  width: 100%;
}

/* ---------- Анимация появления ---------- */
.menu-enter-active,
.menu-leave-active {
  transition:
    opacity 0.25s ease,
    transform 0.25s ease;
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

.header__button-footer {
  display: none;
}

/* ---------- Адаптив ---------- */
@media (max-width: 1024px) {
  .header__nav {
    display: none;
  }

  .header__logo-svg {
    height: 32px;
  }

  .header__container {
    padding-left: 0;
  }

  .header__button,
  .header__ru {
    display: none;
  }
}

@media (max-width: 795px) {
  .header__tagline {
    display: none;
  }
}

@media (min-width: 1025px) {
  .header__button-footer {
    display: flex;
  }
}
</style>
