<template>
  <aside class="sidebar">
    <nav class="sidebar__nav">
      <NuxtLink
        v-for="item in items"
        :key="item.path"
        :to="item.path"
        class="sidebar__link"
        :class="{ 'sidebar__link--active': isActive(item.path) }"
      >
        <span class="sidebar__icon">{{ item.icon }}</span>
        <span class="sidebar__label">{{ item.label }}</span>
      </NuxtLink>
    </nav>
  </aside>
</template>

<script setup lang="ts">
const route = useRoute();

const items = [
  { path: "/storybook", label: "Главная", icon: "⌂" },
  { path: "/storybook/typography", label: "Типографика", icon: "T" },
  { path: "/storybook/colors", label: "Цвета", icon: "◐" },
  { path: "/storybook/icons", label: "Иконки", icon: "★" },
  { path: "/storybook/buttons", label: "Кнопки", icon: "B" },
];

function isActive(path: string): boolean {
  if (path === "/storybook") {
    return route.path === path;
  }
  return route.path.startsWith(path);
}
</script>

<style scoped>
.sidebar {
  width: 240px;
  min-width: 240px;
  border-right: 1px solid var(--color-border-default);
  padding: var(--space-lg) 0;
  height: 100vh;
  position: sticky;
  top: 0;
  overflow-y: auto;
}

.sidebar__nav {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.sidebar__link {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-xs) var(--space-md);
  text-decoration: none;
  font-family: var(--font-heading);
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text-body);
  transition:
    background-color 0.15s,
    color 0.15s;
}

.sidebar__link:hover {
  background-color: var(--color-bg-neutral-soft);
  color: var(--color-text-heading);
}

.sidebar__link--active {
  background-color: #f0f4ff;
  color: var(--color-bg-brand);
  font-weight: 600;
}

.sidebar__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  text-align: center;
  font-size: 14px;
  opacity: 0.7;
}

.sidebar__label {
  white-space: nowrap;
}
</style>
