<template>
  <section id="stats" ref="sectionEl" class="landing-section">
    <div class="stats__grid">
      <div
        v-for="(stat, index) in parsed"
        :key="stat.label"
        v-reveal
        class="stats__card fade-in"
        :style="{ '--reveal-delay': `${index * 100}ms` }"
      >
        <div class="typo-display-md text-brand">
          {{ displayValues[index]
          }}<span v-if="stat.suffix" class="stats__suffix">{{
            stat.suffix
          }}</span>
        </div>
        <div class="text-caption text-color stats__label">
          {{ stat.label }}
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface Stat {
  value: string;
  label: string;
}

interface ParsedStat {
  target: number;
  suffix: string;
  label: string;
}

const props = withDefaults(
  defineProps<{
    stats?: Stat[];
    duration?: number;
  }>(),
  {
    stats: () => [
      {
        value: "2013",
        label: "Год основания с большим опытом разработки и внедрения",
      },
      {
        value: "500+",
        label: "Успешно реализованных проектов и приносящих прибыль клиентам",
      },
      {
        value: "50+",
        label: "Крупных клиентов на постоянной основе сотрудничества",
      },
      {
        value: "4",
        label:
          "Всесторонний подход развитию по 4-м ключевым направлениям бизнеса",
      },
    ],
    duration: 1500,
  },
);

const DURATION = props.duration;

// Парсим: число + суффикс ("13+" → target=13, suffix="+")
const parsed: ParsedStat[] = props.stats.map((s) => {
  const match = /^(\d+)(.*)$/.exec(s.value);
  return {
    target: match?.[1] ? parseInt(match[1], 10) : 0,
    suffix: match?.[2] ?? "",
    label: s.label,
  };
});

const displayValues = ref<string[]>(parsed.map(() => "0"));

const sectionEl = ref<HTMLElement | null>(null);
let observer: IntersectionObserver | null = null;
const rafIds: number[] = [];

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function countUp(target: number, delay: number, index: number) {
  const start = performance.now() + delay;

  const tick = (now: number) => {
    const progress = Math.min(Math.max((now - start) / DURATION, 0), 1);
    const value = Math.round(target * easeOutCubic(progress));
    displayValues.value[index] = String(value);
    if (progress < 1) {
      rafIds[index] = requestAnimationFrame(tick);
    }
  };

  rafIds[index] = requestAnimationFrame(tick);
}

function startCounters() {
  parsed.forEach((item, i) => {
    countUp(item.target, i * 100, i);
  });
}

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          startCounters();
          observer?.disconnect();
          observer = null;
        }
      }
    },
    { threshold: 0.3 },
  );

  if (sectionEl.value) {
    observer.observe(sectionEl.value);
  }
});

onBeforeUnmount(() => {
  observer?.disconnect();
  rafIds.forEach((id) => cancelAnimationFrame(id));
});
</script>

<style scoped>
.landing-section {
  margin-top: 64px;
}

.stats__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}

.stats__card {
  text-align: left;
}

.stats__suffix {
  font-family: var(--font-somic);
  font-weight: 500;
}

.stats__label {
  margin-top: var(--space-xs);
  max-width: 260px;
}

@media (max-width: 1024px) {
  .landing-section {
    margin-top: 44px;
  }

  .stats__grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 28px 24px;
  }
}
</style>
