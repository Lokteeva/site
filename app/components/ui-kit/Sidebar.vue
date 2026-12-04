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
const route = useRoute()

const items = [
  { path: '/storybook/typography', label: 'Типографика', icon: 'T' },
  { path: '/storybook/colors', label: 'Цвета', icon: '◐' },
]

function isActive(path: string): boolean {
  return route.path === path
}
</script>

<style scoped>
.sidebar {
  width: 240px;
  min-width: 240px;
  border-right: 1px solid #e5e7eb;
  padding: 1.5rem 0;
  height: 100vh;
  position: sticky;
  top: 0;
  overflow-y: auto;
}

.sidebar__nav {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.sidebar__link {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.625rem 1.5rem;
  text-decoration: none;
  color: #4A5565;
  font-family: 'Onest', sans-serif;
  font-size: 14px;
  font-weight: 500;
  transition: background-color 0.15s, color 0.15s;
}

.sidebar__link:hover {
  background-color: #f9fafb;
  color: #101828;
}

.sidebar__link--active {
  background-color: #f0f4ff;
  color: #1F50FE;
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
