<template>
  <aside class="filters">
    <div class="filters__sticky">
      <label class="filters__search">
        <svg class="svg16" aria-hidden="true">
          <use href="#icon-search" />
        </svg>
        <input
          v-model="search"
          type="search"
          placeholder="Чем хотелось бы заниматься?"
        />
      </label>

      <UiKitSelect
        v-for="filter in filters"
        :key="filter.key"
        :model-value="model[filter.key]"
        :placeholder="filter.label"
        :options="filter.options"
        @update:model-value="setFilter(filter.key, $event)"
      />

      <UiKitButton
        variant="outline"
        :disabled="!hasActiveFilters"
        @click="reset"
      >
        Сбросить все фильтры
      </UiKitButton>

      <div class="filters__promo">
        <img
          class="filters__promo-image"
          src="/image/hr/25.png"
          alt=""
          aria-hidden="true"
        />
        <h3 class="filters__promo-title">
          Не нашли<br />подходящую<br />вакансию?
        </h3>
        <p class="filters__promo-text">
          Отправьте резюме — мы предложим роль под ваш опыт.
        </p>
        <UiKitButton variant="hero" size="sm" to="#form">Отправить резюме</UiKitButton>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
interface SelectOption {
  label: string;
  value: string;
}

interface FilterConfig {
  key: string;
  label: string;
  options: SelectOption[];
}

const props = withDefaults(
  defineProps<{
    /** переопределяет дефолтный набор фильтров */
    filters?: FilterConfig[];
  }>(),
  {
    filters: () => [
      {
        key: "direction",
        label: "Направление",
        options: [
          { label: "Разработка", value: "dev" },
          { label: "DevOps и инфраструктура", value: "devops" },
          { label: "Управление проектами", value: "pm" },
          { label: "Информационная безопасность", value: "sec" },
        ],
      },
      {
        key: "employment",
        label: "Занятость",
        options: [
          { label: "Полная занятость", value: "full" },
          { label: "Частичная занятость", value: "part" },
        ],
      },
      {
        key: "city",
        label: "Город",
        options: [
          { label: "Москва", value: "msk" },
          { label: "Санкт-Петербург", value: "spb" },
          { label: "Удалённо", value: "remote" },
        ],
      },
      {
        key: "experience",
        label: "Опыт работы",
        options: [
          { label: "Без опыта", value: "none" },
          { label: "1–3 года", value: "1-3" },
          { label: "3–6 лет", value: "3-6" },
          { label: "Более 6 лет", value: "6+" },
        ],
      },
    ],
  },
);

const search = ref("");
const model = defineModel<Record<string, string | null>>({
  default: () => ({}),
});

const hasActiveFilters = computed(() =>
  props.filters.some((f) => model.value[f.key]),
);

const emit = defineEmits<{
  /** поиск меняется по мере ввода */
  search: [value: string];
  reset: [];
}>();

watch(search, (value) => emit("search", value));

function setFilter(key: string, value: string | null) {
  model.value = { ...model.value, [key]: value };
}

function reset() {
  model.value = Object.fromEntries(props.filters.map((f) => [f.key, null]));
  search.value = "";
  emit("reset");
}
</script>

<style scoped>
.filters {
  width: 320px;
  flex-shrink: 0;
}

.filters__sticky {
  position: sticky;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.filters__search {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 16px;
  height: 44px;
  border-radius: var(--radius-pill);
  background: var(--color-bg-white);
}

.filters__search input {
  border: none;
  outline: none;
  background: none;
  width: 100%;
  font-family: var(--font-somic);
  font-size: 14px;
  color: var(--color-text-heading);
}

.filters__search input::placeholder {
  color: var(--color-grey-light);
}

.filters__reset {
  height: 44px;
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-pill);
  background: var(--color-bg-white);
  font-family: var(--font-somic);
  font-size: 14px;
  color: var(--color-text-heading);
  cursor: pointer;
  transition: background 0.2s;
}

.filters__reset:hover:not(:disabled) {
  background: var(--color-bg-neutral-soft);
}

.filters__reset:disabled {
  opacity: 0.5;
  cursor: default;
}

.filters__promo {
  margin-top: 12px;
  position: relative;
  padding: 24px;
  border-radius: var(--radius-lg);
  background:
    radial-gradient(
      90% 80% at 80% 20%,
      rgba(37, 80, 254, 0.9),
      transparent 65%
    ),
    #11192b;
  color: var(--color-bg-white);
  overflow: hidden;
}

.filters__promo-image {
  position: absolute;
  top: 0;
  right: 0;
  width: 150px;
  height: 150px;
  object-fit: cover;
  pointer-events: none;
}

.filters__promo-title {
  font-family: var(--font-somic);
  font-size: 24px;
  font-weight: 500;
  line-height: 1.2;
}

.filters__promo-text {
  margin: 14px 0;
  font-family: var(--font-somic);
  font-size: 14px;
  line-height: 1.4;
  color: rgba(255, 255, 255, 0.75);
}
</style>
