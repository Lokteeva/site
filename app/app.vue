<template>
  <NuxtLoadingIndicator color="#1f50fe" :height="3" />

  <div class="icon-sprite" aria-hidden="true" v-html="iconsSprite" />

  <NuxtLayout>
    <NuxtPage />
    <div v-html="iconsSprite" />
  </NuxtLayout>
</template>

<script setup lang="ts">
import { iconsSprite } from "./components/ui-kit/tokens/icons";
</script>
