<template>
  <div ref="root" class="select" :class="{ 'select--open': isOpen }">
    <button
      type="button"
      class="select__trigger"
      :aria-expanded="isOpen"
      aria-haspopup="listbox"
      @click="toggle"
    >
      <span
        :class="[
          'select__label',
          { 'select__label--placeholder': !selectedLabel },
        ]"
      >
        {{ selectedLabel ?? placeholder }}
      </span>
      <svg class="svg16 select__chevron" aria-hidden="true">
        <use href="#icon-arrow-down" />
      </svg>
    </button>

    <Transition name="select-fade">
      <ul v-if="isOpen" class="select__menu" role="listbox">
        <li
          v-for="option in options"
          :key="option.value"
          class="select__option"
          :class="{ 'select__option--active': option.value === modelValue }"
          role="option"
          :aria-selected="option.value === modelValue"
          @click="select(option.value)"
        >
          {{ option.label }}
        </li>
      </ul>
    </Transition>
  </div>
</template>

<script setup lang="ts">
interface SelectOption {
  label: string;
  value: string;
}

const props = defineProps<{
  placeholder?: string;
  options: SelectOption[];
}>();

const modelValue = defineModel<string | null>({ default: null });

const root = ref<HTMLElement | null>(null);
const isOpen = ref(false);

const selectedLabel = computed(
  () => props.options.find((o) => o.value === modelValue.value)?.label ?? null,
);

function toggle() {
  isOpen.value = !isOpen.value;
}

function select(value: string) {
  modelValue.value = value;
  isOpen.value = false;
}

function onClickOutside(event: MouseEvent) {
  if (
    isOpen.value &&
    root.value &&
    !root.value.contains(event.target as Node)
  ) {
    isOpen.value = false;
  }
}

function onEsc(event: KeyboardEvent) {
  if (event.key === "Escape") isOpen.value = false;
}

onMounted(() => {
  document.addEventListener("click", onClickOutside);
  document.addEventListener("keydown", onEsc);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", onClickOutside);
  document.removeEventListener("keydown", onEsc);
});
</script>

<style scoped>
.select {
  position: relative;
}

.select__trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  height: 44px;
  padding: 0 16px;
  border: 1px solid var(--color-border-default);
  border-radius: 12px;
  background: var(--color-bg-white);
  font-family: var(--font-somic);
  font-size: 14px;
  color: var(--color-text-heading);
  cursor: pointer;
  transition:
    border-color 0.2s,
    background 0.2s;
}

.select__trigger:hover {
  border-color: rgba(31, 80, 254, 0.4);
}

.select--open .select__trigger {
  border-color: var(--color-bg-brand);
}

.select__label {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.select__label--placeholder {
  color: var(--color-text-heading);
}

.select__chevron {
  flex-shrink: 0;
  transition: transform 0.2s;
}

.select--open .select__chevron {
  transform: rotate(180deg);
}

.select__menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  z-index: 10;
  margin: 0;
  padding: 6px;
  list-style: none;
  border: 1px solid var(--color-border-default);
  border-radius: 22px;
  background: var(--color-bg-white);
  box-shadow: 0 12px 32px rgba(16, 24, 40, 0.08);
  max-height: 260px;
  overflow-y: auto;
}

.select__option {
  padding: 10px 12px;
  border-radius: 14px;
  font-family: var(--font-somic);
  font-size: 14px;
  color: var(--color-text-heading);
  cursor: pointer;
  transition: background 0.15s;
}

.select__option:hover {
  background: var(--color-bg-neutral-soft);
}

.select__option--active {
  background: rgba(31, 80, 254, 0.08);
  color: var(--color-bg-brand);
}

.select-fade-enter-active,
.select-fade-leave-active {
  transition:
    opacity 0.15s ease,
    transform 0.15s ease;
}

.select-fade-enter-from,
.select-fade-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
