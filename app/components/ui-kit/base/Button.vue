<!-- src/components/ui-kit/base/Button.vue -->
<template>
  <button
    :class="[
      'ui-btn',
      `ui-btn--${variant}`,
      `ui-btn--${size}`,
      { 'ui-btn--full': fullWidth },
      { 'ui-btn--loading': loading },
      attrs.class
    ]"
    :disabled="disabled || loading"
    @click="$emit('click', $event)"
  >
    <slot name="loading">
      <UIconSpinner v-if="loading" class="ui-btn__spinner" />
    </slot>
    <slot />
  </button>
</template>

<script setup lang="ts">
import { useAttrs } from 'vue'

interface Props {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
  disabled?: boolean
  loading?: boolean
}

withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  fullWidth: false,
  disabled: false,
  loading: false,
})

defineEmits<{
  click: [event: MouseEvent]
}>()

const attrs = useAttrs()
</script>

<style scoped>
.ui-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;

  line-height: 1.5;
  border: 2px solid transparent;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.2s ease;
  user-select: none;
}

.ui-btn:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

.ui-btn:active:not(:disabled) {
  transform: translateY(0);
}

.ui-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.ui-btn--primary {
  background-color: #0ea5e9;
  color: #ffffff;
}

.ui-btn--primary:hover:not(:disabled) {
  background-color: #0284c7;
}

.ui-btn--secondary {
  background-color: #f1f5f9;
  color: #0f172a;
}

.ui-btn--secondary:hover:not(:disabled) {
  background-color: #e2e8f0;
}

.ui-btn--outline {
  background-color: transparent;
  border-color: #0ea5e9;
  color: #0ea5e9;
}

.ui-btn--outline:hover:not(:disabled) {
  background-color: #0ea5e9;
  color: #ffffff;
}

.ui-btn--ghost {
  background-color: transparent;
  color: #0ea5e9;
}

.ui-btn--ghost:hover:not(:disabled) {
  background-color: #f0f9ff;
}

.ui-btn--danger {
  background-color: #ef4444;
  color: #ffffff;
}

.ui-btn--danger:hover:not(:disabled) {
  background-color: #dc2626;
}

.ui-btn--sm {
  padding: 0.375rem 0.75rem;
  font-size: 0.875rem;
}

.ui-btn--md {
  padding: 0.5rem 1rem;
  font-size: 1rem;
}

.ui-btn--lg {
  padding: 0.75rem 1.5rem;
  font-size: 1.125rem;
}

.ui-btn--full {
  width: 100%;
}

.ui-btn__spinner {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
