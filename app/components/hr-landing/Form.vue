<template>
  <section id="form" class="apply mt-120">
    <div class="apply__inner">
      <UiKitLiquidGradient class="apply__bg" />
      
      <!-- Декор: красная лента -->
      <img
        src="/image/bg/bg3.png"
        alt=""
        aria-hidden="true"
        class="apply__ribbon"
      />

      <div v-reveal class="apply__content fade-in">
        <p class="apply__label">
          <svg class="svg18 apply__label-icon" aria-hidden="true">
            <use href="#icon-logo-small" />
          </svg>
          Отправить резюме
        </p>

        <h2 class="apply__title">
          Не нашли<br />
          <span>подходящую вакансию?</span><br />
          Расскажи о себе!
        </h2>

        <!-- Декор: обёртка-якорь для робота и конверта -->
        <div class="apply__decor">
          <img
            src="/image/hr/21.png"
            alt=""
            aria-hidden="true"
            class="apply__robot"
          />
          <img
            src="/image/hr/19.png"
            alt=""
            aria-hidden="true"
            class="apply__envelope"
          />
        </div>

        <form class="apply__form" @submit.prevent="onSubmit">
          <div class="apply__row">
            <div class="apply__field">
              <label class="apply__field-label" for="apply-name">Имя</label>
              <div class="apply__input-shell">
                <input
                  id="apply-name"
                  v-model.trim="form.name"
                  type="text"
                  placeholder="Как к вам обращаться"
                  class="apply__input"
                />
              </div>
            </div>

            <div class="apply__field">
              <label class="apply__field-label" for="apply-direction">
                Направление
              </label>
              <div
                ref="selectRoot"
                class="apply__select"
                :class="{ 'apply__select--open': selectOpen }"
              >
                <button
                  id="apply-direction"
                  type="button"
                  class="apply__input apply__select-trigger"
                  :class="{
                    'apply__select-trigger--placeholder': !form.direction,
                  }"
                  aria-haspopup="listbox"
                  :aria-expanded="selectOpen"
                  @click="selectOpen = !selectOpen"
                  @keydown.down.prevent="moveHighlight(1)"
                  @keydown.up.prevent="moveHighlight(-1)"
                  @keydown.enter.prevent="pickHighlighted"
                  @keydown.esc="selectOpen = false"
                >
                  {{ form.direction || "Выберите специализацию" }}
                  <svg class="svg16 apply__select-arrow" aria-hidden="true">
                    <use href="#icon-down" />
                  </svg>
                </button>

                <ul v-if="selectOpen" class="apply__select-menu" role="listbox">
                  <li
                    v-for="(dir, i) in directions"
                    :key="dir"
                    class="apply__select-option"
                    :class="{
                      'apply__select-option--active': i === highlightIndex,
                      'apply__select-option--selected': dir === form.direction,
                    }"
                    role="option"
                    :aria-selected="dir === form.direction"
                    @click="pick(dir)"
                    @mouseenter="highlightIndex = i"
                  >
                    {{ dir }}
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div class="apply__row">
            <div class="apply__field">
              <label class="apply__field-label" for="apply-phone"
                >Телефон</label
              >
              <div class="apply__input-shell">
                <input
                  id="apply-phone"
                  v-model.trim="form.phone"
                  type="tel"
                  placeholder="+7 900 000 00 00"
                  class="apply__input"
                />
              </div>
            </div>

            <div class="apply__field">
              <label class="apply__field-label" for="apply-link">
                Ссылка на резюме
              </label>
              <div class="apply__input-shell">
                <input
                  id="apply-link"
                  v-model.trim="form.link"
                  type="url"
                  placeholder="https://"
                  class="apply__input"
                />
              </div>
            </div>
          </div>

          <div class="apply__field">
            <label class="apply__field-label" for="apply-comment">
              Комментарий
            </label>
            <div class="apply__input-shell">
              <textarea
                id="apply-comment"
                v-model="form.comment"
                placeholder="Оставить комментарий"
                class="apply__input apply__textarea"
              />
            </div>
          </div>

          <label class="apply__attach">
            <svg class="svg16" aria-hidden="true">
              <use href="#icon-paperclip" />
            </svg>
            <span>Прикрепить файл</span>
            <input
              type="file"
              class="apply__attach-input"
              @change="onFileChange"
            />
          </label>
          <p v-if="fileName" class="apply__attach-name">{{ fileName }}</p>

          <label class="apply__consent">
            <input
              v-model="form.consent"
              type="checkbox"
              class="apply__checkbox"
            />
            <span>Согласен(а) на обработку персональных данных</span>
          </label>

          <button
            type="submit"
            class="apply__submit"
            :disabled="!form.consent || isSending"
          >
            {{ isSending ? "Отправляем…" : "Отправить" }}
          </button>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface ApplyForm {
  name: string;
  direction: string;
  phone: string;
  link: string;
  comment: string;
  file: File | null;
  consent: boolean;
}

const directions = [
  "Разработка",
  "DevOps и инфраструктура",
  "Управление проектами",
  "Тестирование",
  "Аналитика",
  "Дизайн",
];

const form = reactive<ApplyForm>({
  name: "",
  direction: "",
  phone: "",
  link: "",
  comment: "",
  file: null,
  consent: false,
});

const isSending = ref(false);
const fileName = computed(() => form.file?.name ?? "");

/* ---------- Кастомный селект ---------- */
const selectOpen = ref(false);
const highlightIndex = ref(-1);
const selectRoot = ref<HTMLElement | null>(null);

function pick(dir: string) {
  form.direction = dir;
  selectOpen.value = false;
}

function moveHighlight(step: number) {
  if (!selectOpen.value) {
    selectOpen.value = true;
    highlightIndex.value = 0;
    return;
  }
  highlightIndex.value = Math.min(
    Math.max(highlightIndex.value + step, 0),
    directions.length - 1,
  );
}

function pickHighlighted() {
  if (!selectOpen.value || highlightIndex.value < 0) return;

  const dir = directions[highlightIndex.value];
  if (dir !== undefined) {
    pick(dir);
  }
}

// клик мимо — закрыть
function onClickOutside(e: MouseEvent) {
  if (selectRoot.value && !selectRoot.value.contains(e.target as Node)) {
    selectOpen.value = false;
  }
}

onMounted(() => document.addEventListener("click", onClickOutside));
onBeforeUnmount(() => document.removeEventListener("click", onClickOutside));

/* ---------- Отправка ---------- */
function onFileChange(e: Event) {
  const input = e.target as HTMLInputElement;
  form.file = input.files?.[0] ?? null;
}

async function onSubmit() {
  if (!form.consent) return;

  isSending.value = true;
  try {
    const data = new FormData();
    data.set("name", form.name);
    data.set("direction", form.direction);
    data.set("phone", form.phone);
    data.set("link", form.link);
    data.set("comment", form.comment);
    if (form.file) data.set("file", form.file);

    await $fetch("/api/apply", { method: "POST", body: data });

    form.name = "";
    form.direction = "";
    form.phone = "";
    form.link = "";
    form.comment = "";
    form.file = null;
    form.consent = false;
  } catch {
    // показать ошибку — у вас есть перехватчик с toast, он подхватит
  } finally {
    isSending.value = false;
  }
}
</script>

<style scoped>
.apply {
  padding: 0;
}

/* ---------- Контейнер с фоном ---------- */
.apply__inner {
  position: relative;
  border-radius: var(--space-l);
  padding: var(--space-lg) 0;
  background: url("/image/bg/bg1.png") center / cover no-repeat;
  overflow: hidden;
}

/* ---------- Декор: лента ---------- */
.apply__ribbon {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  pointer-events: none;
  z-index: 0;
}

/* ---------- Декор: обёртка-якорь ---------- */
.apply__decor {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}

/* робот прижат к низу карточки — минус нижний паддинг inner */
.apply__robot {
  position: absolute;
  right: 0;
  bottom: calc(-1 * var(--space-lg));
  width: 40%;
}

.apply__envelope {
  position: absolute;
  top: 17%;
  right: 30%;
  width: 10%;
}

/* ---------- Контент над декором ---------- */
.apply__content {
  position: relative;
  z-index: 1;
  max-width: 1440px;
  margin-inline: auto;
  padding-inline: var(--space-xl);
}

/* ---------- Метка «Отправить резюме» ---------- */
.apply__label {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  font-family: var(--font-neo);
  font-size: 18px;
  color: var(--color-bg-white);
}

.apply__label-icon {
  color: var(--color-bg-white);
}

/* ---------- Заголовок — до 60% ширины блока ---------- */
.apply__title {
  margin-top: var(--space-md);
  max-width: 60%;
  font-family: var(--font-somic);
  font-weight: 600;
  font-size: 60px;
  line-height: 100%;
  color: var(--color-bg-white);
}

.apply__title span {
  color: rgba(255, 255, 255, 0.4);
}

/* ---------- Форма — до 50% ширины блока ---------- */
.apply__form {
  margin-top: var(--space-xxl);
  max-width: 50%;
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.apply__row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-md);
}

.apply__field {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.apply__field-label {
  font-family: var(--font-onest);
  font-size: 12px;
  font-weight: 500;
  color: var(--color-bg-white);
}

/* ---------- Поля ввода ---------- */
.apply__input {
  width: 100%;
  padding: 10px var(--space-sm);
  border: none;
  border-radius: var(--radius-lg);
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(4px);
  font-family: var(--font-onest);
  font-size: 14px;
  color: var(--color-bg-white);
  outline: none;
  transition: background 0.25s ease;
}

.apply__input::placeholder {
  color: var(--color-bg-white);
}

.apply__input:focus {
  background: rgba(255, 255, 255, 0.16);
}

/* ---------- Обёртка-«кожух»: держит рамку с прерывистыми углами ---------- */
.apply__input-shell {
  position: relative;
  border-radius: var(--radius-lg);
}

.apply__input-shell::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  border: 1px solid rgba(255, 255, 255, 0.16);
  pointer-events: none;

  /* рамка везде, кроме лево-верхнего и право-нижнего углов, с плавным затуханием */
  mask:
    linear-gradient(#000 0 0),
    radial-gradient(circle at top right, transparent 0 10px, #000 28px),
    radial-gradient(circle at bottom left, transparent 0 10px, #000 28px);
  mask-composite: intersect;
  -webkit-mask-composite: source-in; /* Safari */
}

/* фокус: рамка на обёртке светлеет, пока поле в фокусе */
.apply__input-shell:focus-within::before {
  border-color: var(--color-bg-white);
}

/* ---------- Кастомный селект ---------- */
.apply__select {
  position: relative;
}

.apply__select-trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-xs);
  text-align: left;
  cursor: pointer;
}

.apply__select-trigger--placeholder {
  color: var(--color-bg-white);
}

.apply__select-arrow {
  position: static;
  color: var(--color-bg-white);
  flex-shrink: 0;
  transition: transform 0.2s ease;
}

.apply__select--open .apply__select-arrow {
  transform: rotate(180deg);
}

.apply__select-menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  z-index: 10;
  margin: 0;
  padding: 8px;
  list-style: none;
  border-radius: var(--radius-lg);
  background: #1a1f2e;
  border: 1px solid rgba(255, 255, 255, 0.16);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.4);
  max-height: 260px;
  overflow-y: auto;
}

.apply__select-option {
  padding: 10px 12px;
  border-radius: 10px;
  font-family: var(--font-onest);
  font-size: 14px;
  color: var(--color-bg-white);
  cursor: pointer;
  transition: background 0.15s ease;
}

.apply__select-option--active {
  background: rgba(255, 255, 255, 0.12);
}

.apply__select-option--selected {
  color: var(--color-bg-brand);
}

.apply__textarea {
  min-height: 90px;
  resize: vertical;
  display: block;
}

/* ---------- Прикрепить файл ---------- */
.apply__attach {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  font-family: var(--font-onest);
  font-size: 14px;
  color: var(--color-bg-white);
  cursor: pointer;
  width: max-content;
}

.apply__attach-input {
  position: absolute;
  inset: 0;
  opacity: 0;
  cursor: pointer;
}

.apply__attach-name {
  font-family: var(--font-onest);
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
}

/* ---------- Чекбокс ---------- */
.apply__consent {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
  font-family: var(--font-onest);
  font-size: 13px;
  color: var(--color-bg-white);
  cursor: pointer;
  width: max-content;
}

.apply__checkbox {
  appearance: none;
  -webkit-appearance: none;
  width: 16px;
  height: 16px;
  margin: 0;
  flex-shrink: 0;
  border: 1.5px solid rgba(255, 255, 255, 0.4);
  border-radius: 4px;
  background: transparent;
  cursor: pointer;
  display: grid;
  place-content: center;
  transition: background-color 0.2s ease;
}

/* галочка — через маску псевдоэлемента, цвет красим отдельно */
.apply__checkbox::before {
  content: "";
  width: 10px;
  height: 10px;
  background-color: var(--color-bg-brand);
  transform: scale(0);
  transition: transform 0.15s ease;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M5 12.5l4.5 4.5L19 7.5' fill='none' stroke='black' stroke-width='3.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")
    center / contain no-repeat;
}

.apply__checkbox:checked {
  background-color: #fff;
}

.apply__checkbox:checked::before {
  transform: scale(1);
}

/* ---------- Кнопка отправки ---------- */
.apply__submit {
  padding: 14px 24px;
  border: none;
  border-radius: var(--radius-pill);
  background: var(--color-bg-white);
  font-family: var(--font-onest);
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text-heading);
  cursor: pointer;
  transition:
    opacity 0.25s ease,
    transform 0.15s ease;
}

.apply__submit:hover:not(:disabled) {
  opacity: 0.9;
}

.apply__submit:active:not(:disabled) {
  transform: scale(0.99);
}

.apply__submit:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* ---------- Адаптив ---------- */
@media (max-width: 1024px) {
  .apply__inner {
    padding: 28px 16px 24px;
  }

  .apply__content {
    max-width: 100%;
    padding-inline: 0;
  }

  .apply__decor {
    position: relative;
    inset: auto;
    margin-top: var(--space-md);
  }

  .apply__robot {
    position: static;
    display: block;
    margin: 0 auto;
  }

  .apply__envelope {
    position: absolute;
    top: -10px;
    right: 20%;
  }

  .apply__form {
    max-width: 100%;
    margin-top: var(--space-lg);
  }

  .apply__row {
    grid-template-columns: 1fr;
  }

  .apply__submit {
    width: 100%;
  }
}

@media (max-width: 789px) {
  .apply__title {
    max-width: 100%;
    font-size: 40px;
  }

  .apply__ribbon {
    display: none;
  }
}

@media (max-width: 620px) {
  .apply__title {
    max-width: 100%;
    font-size: 28px;
  }

  .apply__robot {
    position: static;
    display: block;
    width: 60%;
    max-width: 320px;
    margin: 12px 15% 0 0;
  }

  .apply__envelope {
    position: absolute;
    top: -10px;
    right: 10%;
    width: 75px;
  }
}

.apply__inner {
  position: relative;
  border-radius: var(--space-l);
  padding: var(--space-lg) 0;
  background: #0a0a12;
  overflow: hidden;
}

.apply__bg {
  position: absolute;
  inset: 0;
}
</style>
