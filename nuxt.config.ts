export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["~/assets/css/typography.css", "~/assets/css/global.css"],
  modules: ["@nuxt/ui"],
  spaLoadingTemplate: "~/app/spa-loading-template.html",
  vite: {
    build: {
      cssMinify: "esbuild",
    },
  },
});
