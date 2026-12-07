<template>
  <footer v-reveal class="landing-footer landing-footer--full fade-in">
    <div class="landing-section__inner">
      <div class="footer__inner col-span-4 col-start-1">
        <div class="text-h4 text-heading">Logo</div>
        <div class="landing-footer__links">
          <NuxtLink
            v-for="link in links"
            :key="link.to"
            :to="link.to"
            class="text-body text-body-subtle"
          >
            {{ link.label }}
          </NuxtLink>
        </div>
        <div class="text-body-subtle" style="margin-top: var(--space-md)">
          © 2026 Все права защищены
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const links = [
  { to: "/", label: "Главная" },
  { to: "/site-a", label: "Site A" },
  { to: "/site-b", label: "Site B" },
  { to: "/storybook", label: "Storybook" },
];
</script>

<style scoped>
.landing-footer {
  background: var(--color-text-heading);
  color: var(--color-bg-white);
}

.landing-footer .landing-section__inner {
  padding-top: var(--space-lg);
  padding-bottom: var(--space-lg);
}

.footer__inner {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.landing-footer__links {
  display: flex;
  gap: var(--space-md);
  flex-wrap: wrap;
}

.landing-footer__links a {
  color: var(--color-bg-white);
  text-decoration: none;
  opacity: 0.8;
  transition: opacity 0.15s;
}

.landing-footer__links a:hover {
  opacity: 1;
}

.landing-footer--full {
  margin-left: calc(-1 * var(--space-xl));
  margin-right: calc(-1 * var(--space-xl));
}
</style>
