<template>
  <header class="header">
    <div class="header__container">
      <svg width="172" class="header__logo-svg" aria-hidden="true">
        <use href="#icon-logo" />
      </svg>

      <nav class="header__nav text-somic-14 fw600">
        <NuxtLink to="/hr" class="header__nav-link">Главная</NuxtLink>

        <UiKitDropdown
          title="О нас"
          :items="aboutItems"
          :active="isAboutActive"
          :active-anchor="activeAnchor"
        />
        <UiKitDropdown
          title="Карьера"
          :items="careerItems"
          :active="isCareerActive"
          :active-anchor="activeAnchor"
        />

        <NuxtLink to="/events" class="header__nav-link">События</NuxtLink>
        <NuxtLink to="/group" class="header__nav-link"
          >Centicore Group</NuxtLink
        >
      </nav>

      <div class="flex gap-8">
        <UiKitButton variant="dark" to="/hr/vacancies" class="header__button">
          Вакансии
          <svg class="svg16" aria-hidden="true">
            <use href="#icon-arrow-up" />
          </svg>
        </UiKitButton>
        <UiKitButton
          class="header__burger"
          variant="dark-icon"
          :aria-label="menuOpen ? 'Закрыть меню' : 'Открыть меню'"
          :aria-expanded="menuOpen"
          @click="menuOpen = !menuOpen"
        >
          <svg v-if="!menuOpen" class="svg18" aria-hidden="true">
            <use href="#icon-menu" />
          </svg>
          <svg v-else class="svg18" aria-hidden="true">
            <use href="#icon-x" />
          </svg>
        </UiKitButton>
      </div>
    </div>
  </header>

  <Teleport to="body">
    <Transition name="menu">
      <div v-if="menuOpen" class="menu" role="dialog" aria-modal="true">
        <div class="menu__inner">
          <nav class="menu__nav">
            <NuxtLink
              to="/hr"
              class="menu__item"
              :class="{ 'menu__item--active': isActivePath('/hr') }"
              @click="close"
            >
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
                <a
                  href="/hr#about"
                  class="menu__sublink"
                  :class="{
                    'menu__sublink--active': isActivePath('/hr#about'),
                  }"
                  @click="close"
                  >Наша компания</a
                >
                <a
                  href="/hr#principles"
                  class="menu__sublink"
                  :class="{
                    'menu__sublink--active': isActivePath('/hr#principles'),
                  }"
                  @click="close"
                  >Ценности</a
                >
                <a
                  href="/hr#care"
                  class="menu__sublink"
                  :class="{ 'menu__sublink--active': isActivePath('/hr#care') }"
                  @click="close"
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
                <NuxtLink
                  to="/hr/vacancies"
                  class="menu__sublink"
                  :class="{
                    'menu__sublink--active': isActivePath('/hr/vacancies'),
                  }"
                  @click="close"
                  >Вакансии</NuxtLink
                >
                <a
                  href="/hr#form"
                  class="menu__sublink"
                  :class="{ 'menu__sublink--active': isActivePath('/hr#form') }"
                  @click="close"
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
            <a href="mailto:hq@centicore.ru" class="menu__email">
              hq@centicore.ru
            </a>

            <UiKitButton
              variant="dark"
              to="/hr/vacancies"
              class="header__button-footer mt-24"
            >
              Смотреть вакансии
              <svg class="svg16" aria-hidden="true">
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
const route = useRoute();

const isCareerActive = computed(() => route.path.startsWith("/hr/vacancies"));
const activeAnchor = ref<string | null>(null);
let observer: IntersectionObserver | null = null;

function isActivePath(path: string): boolean {
  if (path.includes("#")) {
    const [p, anchor] = path.split("#");
    return route.path === p && route.hash === "#" + anchor;
  }
  return route.path === path;
}

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];

      if (visible) activeAnchor.value = `#${visible.target.id}`;
    },
    { rootMargin: "-96px 0px -66% 0px" },
  );

  document
    .querySelectorAll<HTMLElement>("[data-menu-section]")
    .forEach((el) => observer?.observe(el));
});

const isAboutActive = computed(() =>
  ["#about", "#principles", "#care"].includes(activeAnchor.value ?? ""),
);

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
  observer?.disconnect();
});

const aboutItems = [
  { label: "Наша компания", href: "/hr#about", icon: "icon-team" },
  { label: "Ценности", href: "/hr#principles", icon: "icon-star" },
  { label: "Работа у нас", href: "/hr#care", icon: "icon-briefcase" },
];

const careerItems = [
  { label: "Вакансии", to: "/hr/vacancies", icon: "icon-briefcase" },
  { label: "Реферальная программа", href: "/hr#form", icon: "icon-present" },
];
</script>

<style scoped>
.header {
  position: fixed;
  top: var(--space-sm);
  left: var(--space-xl);
  right: var(--space-xl);
  max-width: calc(1440px - 2 * var(--space-xl));
  margin-inline: auto;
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
  height: 48px;
}

.header__container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  margin: 0 auto;
  padding: 12px var(--space-lg);
}

.header__nav {
  display: flex;
  align-items: center;
  gap: 14px;
}

.header__nav > * {
  border-radius: var(--radius-pill);
  transition:
    background 0.2s ease,
    color 0.2s ease;
}

.header__nav > *:hover {
  background: var(--color-bg-brand-active);
  color: var(--color-bg-brand);
  cursor: pointer;
}

.header__nav-link {
  padding: 11px 14px;
  color: var(--color-text-heading);
  text-decoration: none;
}

.header__nav-link:hover {
  color: var(--color-bg-brand);
  background: var(--color-bg-brand-active);
}

.header__nav-link.router-link-exact-active {
  color: var(--color-bg-brand);
  position: relative;
}

.header__nav-link.router-link-exact-active::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: 5px;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--color-bg-brand);
  transform: translateX(-50%);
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

.menu__item--active {
  color: var(--color-bg-brand);
  position: relative;
}

.menu__item--active::after {
  content: "";
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--color-bg-brand);
}

.menu__sublink--active {
  color: var(--color-bg-brand);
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
}

@media (max-width: 365px) {
  .header__button {
    display: none;
  }

  .header__button-footer {
    display: flex;
  }
}

@media (min-width: 1025px) {
  .header .header__burger {
    display: none;
  }
}
</style>
