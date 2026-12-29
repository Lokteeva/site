<template>
  <div ref="rootEl" class="dropdown" :class="{ 'dropdown--open': open }">
    <button
      type="button"
      class="dropdown__trigger text-somic-14 fw600"
      :aria-expanded="open"
      :class="{ 'dropdown__trigger--active': active }"
      @click="toggle"
    >
      {{ title }}
      <svg
        class="svg16 dropdown__chevron"
        :class="{ 'dropdown__chevron--open': open }"
        aria-hidden="true"
      >
        <use href="#icon-down" />
      </svg>
    </button>

    <Transition name="dropdown">
      <div v-if="open" class="dropdown__panel" role="menu">
        <component
          :is="item.to ? NuxtLink : 'a'"
          v-for="item in items"
          :key="item.label"
          v-bind="item.to ? { to: item.to } : { href: item.href }"
          class="dropdown__item"
          :class="{
            'dropdown__item--active': isItemActive(item),
          }"
          role="menuitem"
          @click="close"
        >
          <svg v-if="item.icon" class="dropdown__icon" aria-hidden="true">
            <use :href="`#${item.icon}`" />
          </svg>
          <span>{{ item.label }}</span>
        </component>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
interface DropdownItem {
  label: string;
  /** якорь или внешний путь: "#about" */
  href?: string;
  /** внутрисайтовый роут: "/about" */
  to?: string;
  /** id иконки из спрайта, например "icon-team" */
  icon?: string;
  active?: boolean;
}

withDefaults(
  defineProps<{
    title: string;
    items: DropdownItem[];
    active?: boolean;
  }>(),
  {},
);

const NuxtLink = resolveComponent("NuxtLink");
const route = useRoute();

const open = ref(false);
const rootEl = ref<HTMLElement | null>(null);

function toggle() {
  open.value = !open.value;
}

function close() {
  open.value = false;
}

// Проверка активности пункта меню
function isItemActive(item: DropdownItem): boolean {
  if (item.to) {
    return route.path === item.to;
  }
  if (item.href) {
    if (item.href.startsWith('#')) {
      // Якорь на текущей странице
      return route.hash === item.href;
    }
    // Полный путь с якорем: /hr#about
    const [p, anchor] = item.href.split('#');
    return route.path === p && route.hash === '#' + anchor;
  }
  return false;
}

// клик вне компонента закрывает
function onClickOutside(e: MouseEvent) {
  if (open.value && rootEl.value && !rootEl.value.contains(e.target as Node)) {
    close();
  }
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === "Escape") close();
}

onMounted(() => {
  document.addEventListener("click", onClickOutside);
  document.addEventListener("keydown", onKeydown);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", onClickOutside);
  document.removeEventListener("keydown", onKeydown);
});
</script>

<style scoped>
.dropdown {
  position: relative;
}

/* Триггер: пилюля как у активного пункта меню */
.dropdown__trigger {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 11px 14px;
  border: none;
  border-radius: 999px;
  background: transparent;
  color: var(--color-gray-900);
  cursor: pointer;
  transition:
    background 0.2s ease,
    color 0.2s ease;
}

.dropdown__trigger:hover {
  background: var(--color-bg-brand-soft, #1f50fe1a);
}

.dropdown--open .dropdown__trigger,
.dropdown__trigger:hover {
  background: var(--color-bg-brand-soft, #1f50fe1a);
  color: var(--color-bg-brand);
}

.dropdown__chevron {
  transition: transform 0.25s ease;
}

.dropdown--open .dropdown__chevron {
  transform: rotate(180deg);
}

/* Панель */
.dropdown__panel {
  position: absolute;
  top: calc(100% + 16px);
  left: 150%;
  transform: translateX(-50%);
  min-width: 288px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 8px;
  border-radius: 22px;
  border: 1px solid #fff;
  background: linear-gradient(320deg, #fffffff5, #f3f8ffe0, #fffffff0);
  box-shadow: 0 24px 48px rgba(16, 24, 40, 0.12);
  z-index: 110;
}

/* Пункт меню */
.dropdown__item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 12px;
  height: 48px;
  border-radius: 14px;
  font-family: var(--font-somic);
  font-size: 15px;
  font-weight: 600;
  color: var(--color-gray-900);
  text-decoration: none;
  transition:
    background 0.2s ease,
    color 0.2s ease;
}

.dropdown__item:hover {
  background: var(--color-bg-white);
  color: var(--color-bg-brand);
  .dropdown__icon {
    color: var(--color-bg-brand);
  }
}

.dropdown__icon {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  color: var(--color-344F85);
}

.dropdown__trigger--active {
  color: var(--color-bg-brand);
  position: relative;
}

.dropdown__trigger--active::after {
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

.dropdown__item--active {
  color: var(--color-bg-brand);
  background: var(--color-bg-white);
}

.dropdown__item--active .dropdown__icon {
  color: var(--color-bg-brand);
}

.dropdown__item.router-link-exact-active {
  color: var(--color-bg-brand);
  background: var(--color-bg-white);
}

/* Анимация */
.dropdown-enter-active,
.dropdown-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(-8px);
}

.dropdown-enter-to,
.dropdown-leave-from {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}
</style>
