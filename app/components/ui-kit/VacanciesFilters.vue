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

      <div class="filters__selects">
        <UiKitSelect
          v-for="filter in filters"
          :key="filter.key"
          :model-value="model[filter.key]"
          :placeholder="filter.label"
          :options="filter.options"
          @update:model-value="setFilter(filter.key, $event)"
        />
      </div>

      <UiKitButton
        variant="outline"
        class="filters__reset-btn"
        :disabled="!hasActiveFilters"
        @click="reset"
      >
        Сбросить все фильтры
      </UiKitButton>

      <UiKitVacanciesPromo class="filters__promo" />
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
  top: 96px;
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

.filters__search svg {
  flex-shrink: 0;
  color: var(--color-grey-light);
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

.filters__selects {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.filters__promo {
  margin-top: 12px;
}

@media (max-width: 900px) {
  .filters {
    width: 100%;
  }

  .filters__sticky {
    position: static;
  }

  .filters__selects {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }

  .filters__reset-btn {
    width: 100%;
  }

  .filters__promo {
    display: none;
  }
}
</style>
