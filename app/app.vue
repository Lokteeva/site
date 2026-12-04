<template>
  <NuxtLayout>
    <NuxtPage />
    <div v-html="iconsSprite" />
  </NuxtLayout>
</template>

<script setup lang="ts">
import { iconsSprite } from "./components/ui-kit/tokens/icons";
</script>
