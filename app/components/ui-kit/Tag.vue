<template>
  <span class="tag" :class="`tag--${variant}`"><slot /></span>
</template>

<script setup lang="ts">
interface Props {
  variant?: "dark" | "light" | "white" | "grey" | "brand";
}

withDefaults(defineProps<Props>(), {
  variant: "dark",
});
</script>

<style scoped>
.tag {
  display: inline-flex;
  align-items: center;
  padding: 6px 12px;
  border-radius: var(--radius-pill);
  font-family: var(--font-somic);
  font-size: 14px;
  font-weight: 400;
  line-height: 16.8px;
  letter-spacing: -0.28px;
  text-transform: uppercase;
  overflow-wrap: break-word;
  word-break: break-word;
  transition:
    background-color 0.2s,
    color 0.2s;
}

.tag--dark {
  border: 1px solid var(--color-gray-900);
  color: var(--color-gray-900);
  background: transparent;
}

.tag--dark:hover {
  background: var(--color-gray-900);
  color: var(--color-bg-white);
}

.tag--light {
  border: 1px solid var(--color-bg-white);
  color: var(--color-bg-white);
  background: transparent;
}

.tag--light:hover {
  background: var(--color-bg-white);
  color: var(--color-gray-900);
}

.tag--white {
  border: 1px solid var(--color-bg-white);
  color: var(--color-gray-900);
  background: var(--color-bg-white);
  text-transform: none;
  font-weight: 600;
  font-size: 12px;
  line-height: 12px;
}

.tag--white:hover {
  background: var(--color-gray-900);
  color: var(--color-bg-white);
}

.tag--grey {
  border: 1px solid var(--color-bg-white);
  color: var(--color-gray-900);
  background: #f5f5f5;
  text-transform: none;
  font-weight: 600;
  font-size: 14px;
  line-height: 16.8px;
}

.tag--grey:hover {
  background: var(--color-gray-900);
  color: var(--color-bg-white);
}

.tag--brand {
  border: 1px solid rgba(31, 80, 254, 0.4);
  color: var(--color-bg-brand);
  background: transparent;
  font-size: 12px;
  line-height: 14px;
  font-weight: 500;
}

.tag--brand:hover {
  border-color: var(--color-bg-brand);
  background: rgba(31, 80, 254, 0.08);
}

@media (max-width: 1024px) {
  .tag {
    font-size: 10px;
    padding: 6px 10px;
  }

  .tag--dark {
    border: 1px solid var(--color-grey-light);
  }

  .tag--light {
    border: 1px solid rgba(255, 255, 255, 0.4);
  }

  .tag--white {
    border: 1px solid var(--color-bg-white);
  }
}
</style>
