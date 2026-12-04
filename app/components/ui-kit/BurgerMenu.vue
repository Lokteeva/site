<template>
  <div class="burger">
    <MotionButton
      class="burger__button"
      :class="{ 'burger__button--open': isOpen }"
      @click="toggle"
      :whileHover="{ scale: 1.1 }"
      :whileTap="{ scale: 0.95 }"
      aria-label="Меню"
    >
      <MotionSpan
        class="burger__line"
        :variants="lineVariants.top"
        :animate="isOpen ? 'open' : 'closed'"
      />
      <MotionSpan
        class="burger__line"
        :variants="lineVariants.middle"
        :animate="isOpen ? 'open' : 'closed'"
      />
      <MotionSpan
        class="burger__line"
        :variants="lineVariants.bottom"
        :animate="isOpen ? 'open' : 'closed'"
      />
    </MotionButton>

    <AnimatePresence>
      <MotionDiv
        v-if="isOpen"
        class="burger__overlay"
        :variants="overlayVariants"
        :initial="false"
        :animate="'visible'"
        :exit="'hidden'"
        @click="close"
      >
        <MotionDiv
          class="burger__panel"
          :variants="panelVariants"
          :initial="false"
          :animate="'visible'"
          :exit="'hidden'"
          :transition="{ type: 'tween', duration: 0.3 }"
          @click.stop
        >
          <h3 class="burger__title text-h4 text-heading">Variants</h3>
          <nav class="burger__nav">
            <MotionDiv
              v-for="variant in variants"
              :key="variant.id"
              :variants="linkVariants"
              :initial="false"
              :animate="'visible'"
              :transition="{ delay: 0.05 * variant.id, duration: 0.2 }"
            >
              <NuxtLink
                :to="variant.path"
                class="burger__link"
                :class="{ 'burger__link--active': variant.active }"
                @click="close"
              >
                {{ variant.label }}
              </NuxtLink>
            </MotionDiv>
          </nav>
        </MotionDiv>
      </MotionDiv>
    </AnimatePresence>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { MotionButton, MotionSpan, MotionDiv, AnimatePresence } from 'motion-v'

const isOpen = ref(false)

const variants = [
  { id: 1, label: 'Site A', path: '/site-a', active: true },
  { id: 2, label: 'Site B', path: '/site-b', active: false },
]

const lineVariants = {
  top: {
    closed: { rotate: 0, y: 0 },
    open: { rotate: 45, y: 5 },
  },
  middle: {
    closed: { opacity: 1 },
    open: { opacity: 0 },
  },
  bottom: {
    closed: { rotate: 0, y: 0 },
    open: { rotate: -45, y: -5 },
  },
}

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
}

const panelVariants = {
  hidden: { x: '-100%', opacity: 0 },
  visible: { x: 0, opacity: 1 },
}

const linkVariants = {
  hidden: { x: -20, opacity: 0 },
  visible: { x: 0, opacity: 1 },
}

function toggle() {
  isOpen.value = !isOpen.value
}

function close() {
  isOpen.value = false
}
</script>

<style scoped>
.burger {
  position: fixed;
  top: var(--space-md);
  right: var(--space-md);
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: var(--space-xs);
}

.burger__line {
  display: block;
  width: 24px;
  height: 2px;
  background-color: var(--color-text-heading);
}

.burger__overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 999;
}

.burger__panel {
  position: absolute;
  top: 0;
  left: 0;
  width: 280px;
  height: 100%;
  background: var(--color-bg-white);
  padding: var(--space-lg);
  box-shadow: 4px 0 12px rgba(0, 0, 0, 0.1);
}

.burger__title {
  margin-bottom: var(--space-md);
}

.burger__nav {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.burger__link {
  font-family: var(--font-heading);
  font-size: 16px;
  font-weight: 500;
  color: var(--color-text-body);
  text-decoration: none;
  padding: var(--space-xs) 0;
}

.burger__link--active {
  color: var(--color-bg-brand);
  font-weight: 600;
}
</style>
