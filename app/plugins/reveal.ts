export default defineNuxtPlugin((nuxtApp) => {
  let observer: IntersectionObserver | null = null;

  nuxtApp.vueApp.directive("reveal", {
    getSSRProps() {
      return {};
    },
    mounted(el: HTMLElement) {
      if (!observer) {
        observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
              } else {
                entry.target.classList.remove("is-visible");
              }
            }
          },
          { threshold: 0.15 },
        );
      }
      observer.observe(el);
    },
    unmounted(el: HTMLElement) {
      observer?.unobserve(el);
    },
  });
});
