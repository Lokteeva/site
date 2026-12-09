<template>
  <UButton
    :to="to"
    :target="isExternal ? '_blank' : undefined"
    :label="iconOnly ? undefined : text || 'Подробнее'"
    :icon="iconName"
    trailing
    :square="iconOnly"
    :class="classes"
    :aria-label="iconOnly ? text || ariaLabel : undefined"
  />
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    to: string
    text?: string
    icon?: 'arrow' | 'plus' | 'none'
    variant?: 'white' | 'blue' | 'transparent'
    iconOnly?: boolean
    ariaLabel?: string
  }>(),
  {
    text: 'Подробнее',
    icon: 'arrow',
    variant: 'white',
    iconOnly: false,
    ariaLabel: ''
  }
)

const iconName = computed(() =>
  props.icon === 'arrow'
    ? 'i-lucide-arrow-up-right'
    : props.icon === 'plus'
      ? 'i-lucide-plus'
      : undefined
)

const isExternal = computed(() => /^https?:\/\//.test(props.to))

const classes = computed(() => [
  'ui-btn',
  `ui-btn--${props.variant}`,
  { 'ui-btn--icon-only': props.iconOnly }
])
</script>

<style scoped>
.ui-btn {
  border-radius: 999px !important;
  font-family: 'Onest', sans-serif;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-decoration: none;
  cursor: pointer;
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease;
}

.ui-btn:hover {
  transform: translateY(-2px);
}

.ui-btn:not(.ui-btn--icon-only) {
  padding: 18px 32px !important;
}

.ui-btn--white {
  background-color: #fff !important;
  color: #0a0f1e !important;
}

.ui-btn--white:hover {
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);
}

.ui-btn--blue {
  background-color: #1f50fe !important;
  color: #fff !important;
}

.ui-btn--blue:hover {
  box-shadow: 0 12px 32px rgba(31, 80, 254, 0.35);
}

.ui-btn--transparent {
  background-color: transparent !important;
  color: currentColor !important;
  border: 1px solid currentColor !important;
}

.ui-btn--transparent:hover {
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);
}

.ui-btn--icon-only {
  width: 40px !important;
  height: 40px !important;
  padding: 0 !important;
}
</style>
