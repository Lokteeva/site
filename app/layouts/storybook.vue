<template>
  <div class="storybook-layout">
    <UiKitSidebar />
    <main class="storybook-layout__content">
      <NuxtPage />
    </main>
  </div>
</template>

<script setup lang="ts">
import UiKitSidebar from '~/components/ui-kit/Sidebar.vue'
</script>

<style scoped>
.storybook-layout {
  display: flex;
  min-height: 100vh;
}

.storybook-layout__content {
  flex: 1;
  padding: var(--space-xl);
  max-width: 960px;
  overflow-y: auto;
}
</style>
