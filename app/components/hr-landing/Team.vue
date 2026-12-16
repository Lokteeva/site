<template>
  <section id="team" class="team mt-120">
    <UiKitHrTitleBlock
      v-reveal
      class="fade-in"
      top-text="Команда"
      title="За технологиями"
      subtitle="стоят люди"
    />

    <!-- Один ряд: видео-карточка + лента -->
    <div v-reveal class="team__row mt-64 fade-in">
      <article
        ref="videoBoxEl"
        class="team__card team__card--video"
        @mousemove="onMove"
        @mouseleave="onLeave"
        @click="openPlayer"
      >
        <p class="team__quote team__quote--video">
          Лучшая компания, с которой посчастливилось поработать. Рекомендую!
        </p>

        <div class="team__video">
          <img
            src="/image/img/1.jpg"
            alt="Дмитрий Соколов"
            class="team__video-img"
            loading="lazy"
          />
          <div class="team__shade" />

          <!-- Убегающая кнопка play -->
          <button
            type="button"
            class="team__play"
            :style="playStyle"
            aria-label="Смотреть видео"
            @click.stop="openPlayer"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9.5 7.5v9l7-4.5z" />
            </svg>
          </button>
        </div>
      </article>

      <!-- Лента белых карточек -->
      <div class="team__viewport">
        <div class="team__track">
          <article
            v-for="(item, i) in doubledItems"
            :key="`${item.id}-${i}`"
            class="team__card"
          >
            <p class="team__quote" :class="{ 'team__quote--lead': item.lead }">
              {{ item.text }}
            </p>

            <footer class="team__footer">
              <img
                :src="item.avatar"
                :alt="item.name"
                class="team__avatar"
                loading="lazy"
              />
              <div>
                <p class="team__name">{{ item.name }}</p>
                <p class="team__role">{{ item.role }}</p>
              </div>
            </footer>
          </article>
        </div>
      </div>
    </div>

    <!-- Большой видео-плеер -->
    <Teleport to="body">
      <div v-if="playing" class="team__modal" @click.self="closePlayer">
        <video
          ref="videoEl"
          class="team__modal-video"
          :src="videoSrc"
          controls
          playsinline
          preload="auto"
          autoplay
        />
        <button
          type="button"
          class="team__modal-close"
          aria-label="Закрыть видео"
          @click="closePlayer"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M6 6l12 12M18 6L6 18"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            />
          </svg>
        </button>
      </div>
    </Teleport>
  </section>
</template>

<script setup lang="ts">
interface ReviewItem {
  id: number;
  type?: "video" | "text";
  lead?: boolean;
  text: string;
  name: string;
  role?: string;
  avatar?: string;
}

const videoSrc = ref(
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
);

const playing = ref(false);
const videoEl = ref<HTMLVideoElement | null>(null);

const items: ReviewItem[] = [
  {
    id: 2,
    text: "Компания создает условия, в которых хочется расти вместе с продуктом. Крутые эксперты рядом, современное внимание к качеству — то, что нужно для сильной карьеры.",
    name: "Иван Иванов",
    role: "Менеджер",
    avatar: "/image/img/avatar-1.jpg",
  },
  {
    id: 3,
    lead: true,
    text: "Работа в этой компании дает уникальную свободу для роста",
    name: "Иван Иванов",
    role: "Менеджер",
    avatar: "/image/img/avatar-2.jpg",
  },
  {
    id: 4,
    text: "Компания создает условия, в которых хочется расти вместе с продуктом. Крутые эксперты рядом, современное внимание к качеству — это именно то, что нужно для сильной карьеры.",
    name: "Иван Иванов",
    role: "Менеджер",
    avatar: "/image/img/avatar-1.jpg",
  },
  {
    id: 5,
    text: "Здесь ценят инициативу и дают пространство для своих решений. За полгода вырос от джуна до ведущего разработчика.",
    name: "Анна Петрова",
    role: "Разработчик",
    avatar: "/image/img/avatar-2.jpg",
  },
  {
    id: 6,
    text: "Атмосфера открытости и поддержка на каждом этапе. Не страшно предлагать идеи и браться за сложные задачи.",
    name: "Сергей Морозов",
    role: "Аналитик",
    avatar: "/image/img/avatar-1.jpg",
  },
];

// только белые карточки — видео-карточка в ряду отдельно
const cards = items.filter((item) => item.type !== "video");
const doubledItems = [...cards, ...cards];

/* ---------- Убегающая кнопка play ---------- */
const videoBoxEl = ref<HTMLElement | null>(null);
const offset = ref({ x: 0, y: 0 });

const playStyle = computed(() => ({
  transform: `translate(calc(-50% + ${offset.value.x}px), calc(-50% + ${offset.value.y}px))`,
}));

const DODGE_RADIUS = 120;
const DODGE_MAX = 50;

function onMove(e: MouseEvent) {
  const box = videoBoxEl.value;
  if (!box || playing.value) return;

  const rect = box.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;

  const dx = cx - e.clientX;
  const dy = cy - e.clientY;
  const dist = Math.hypot(dx, dy);

  if (dist > 0 && dist < DODGE_RADIUS) {
    const f = ((DODGE_RADIUS - dist) / DODGE_RADIUS) * DODGE_MAX;
    offset.value = { x: (dx / dist) * f, y: (dy / dist) * f };
  } else {
    offset.value = { x: 0, y: 0 };
  }
}

function onLeave() {
  offset.value = { x: 0, y: 0 };
}

/* ---------- Плеер ---------- */
function openPlayer() {
  playing.value = true;
  document.body.style.overflow = "hidden";
}

function closePlayer() {
  playing.value = false;
  document.body.style.overflow = "";
}

function onKey(e: KeyboardEvent) {
  if (e.key === "Escape" && playing.value) closePlayer();
}

onMounted(() => window.addEventListener("keydown", onKey));

onBeforeUnmount(() => {
  window.removeEventListener("keydown", onKey);
  videoEl.value?.pause();
  document.body.style.overflow = "";
});
</script>

<style scoped>
.team {
  max-width: 1440px;
  margin-inline: auto;
  padding: 0 var(--space-xl);
}

/* ---------- Ряд: видео-карточка + лента ---------- */
.team__row {
  --card-h: 436px; /* единая высота ряда — карточки и видео всегда в одной линии */

  display: flex;
  gap: var(--space-xs);
  height: var(--card-h);
  overflow: hidden;
}

/* ---------- Карточки ---------- */
.team__card {
  width: 327px;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: var(--space-md);
  border-radius: var(--radius-ml);
  background: var(--color-bg-white);
  box-shadow: 0 2px 12px rgba(16, 24, 40, 0.04);
  flex-shrink: 0;
}

.team__card--video {
  background: var(--color-gray-900);
  color: var(--color-bg-white);
  gap: var(--space-xs);
  cursor: pointer;
  z-index: 2;
}

/* ---------- Лента ---------- */
.team__viewport {
  flex: 1; /* занимает всё место справа от видео-карточки */
  min-width: 0;
  overflow: hidden;
  /* карточки плавно «выныривают» из-за видео-карточки */
  -webkit-mask-image: linear-gradient(
    to right,
    transparent 0,
    #000 160px,
    #000 calc(100% - 60px),
    transparent 100%
  );
  mask-image: linear-gradient(
    to right,
    transparent 0,
    #000 160px,
    #000 calc(100% - 60px),
    transparent 100%
  );
}

.team__track {
  display: flex;
  gap: var(--space-xs);
  width: max-content;
  height: 100%;
  animation: team-scroll 40s linear infinite;
}

.team__viewport:hover .team__track {
  animation-play-state: paused;
}

@keyframes team-scroll {
  from {
    transform: translateX(0);
  }
  /* сдвиг на длину одной половины списка (минус половина gap) */
  to {
    transform: translateX(calc(-50% - var(--space-xs) / 2));
  }
}

@media (prefers-reduced-motion: reduce) {
  .team__track {
    animation: none;
  }
}

/* ---------- Цитаты ---------- */
.team__quote {
  font-family: var(--font-somic);
  font-size: 18px;
  line-height: 25.2px;
  letter-spacing: -1px;
  color: var(--color-text-body);
}

.team__quote--lead {
  font-family: var(--font-somic);
  font-weight: 400;
  font-size: 34px;
  line-height: 1.2;
  letter-spacing: -0.2px;
  color: var(--color-text-heading);
}

.team__quote--video {
  font-size: 15px;
  color: var(--color-bg-white);
  opacity: 0.9;
}

/* ---------- Видео-превью ---------- */
.team__video {
  position: relative;
  flex: 1;
  border-radius: var(--radius-ml);
  overflow: hidden;
}

.team__video-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.team__shade {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgb(28 60 150 / 0.35),
    rgb(20 30 90 / 0.35)
  );
  pointer-events: none;
}

/* убегающая кнопка play — как в блоке «О нас» */
.team__play {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 76px;
  height: 76px;
  border: 0;
  border-radius: 50%;
  background: var(--color-bg-white);
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: transform 0.18s ease-out;
  will-change: transform;
}

.team__play svg {
  width: 70px;
  height: 70px;
  fill: var(--color-gray-900);
  margin-left: 3px;
}

.team__play:hover {
  box-shadow: 0 8px 24px rgb(16 24 40 / 0.18);
}

/* ---------- Подвал карточки ---------- */
.team__footer {
  margin-top: auto;
  display: flex;
  align-items: center;
  gap: var(--space-xs);
}

.team__avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
}

.team__name {
  font-family: var(--font-somic);
  font-weight: 600;
  font-size: 14px;
  color: var(--color-text-heading);
}

.team__role {
  font-family: var(--font-somic);
  font-size: 12px;
  color: var(--color-text-body-subtle);
}

/* ---------- Модальный плеер ---------- */
.team__modal {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: grid;
  place-items: center;
  background: rgb(10 15 30 / 0.85);
  padding: var(--space-md);
}

.team__modal-video {
  width: min(1100px, 92vw);
  aspect-ratio: 16 / 9;
  border-radius: var(--radius-ml);
  background: #000;
  box-shadow: 0 30px 80px rgb(0 0 0 / 0.5);
}

.team__modal-close {
  position: absolute;
  top: 24px;
  right: 24px;
  width: 48px;
  height: 48px;
  border: 0;
  border-radius: 50%;
  background: var(--color-bg-white);
  color: var(--color-gray-900);
  cursor: pointer;
  display: grid;
  place-items: center;
}

.team__modal-close svg {
  width: 20px;
  height: 20px;
}

/* ---------- Адаптив ---------- */
@media (max-width: 1024px) {
  .team__row {
    --card-h: 380px;
    flex-direction: column;
    height: auto;
  }

  .team__card {
    width: 280px;
    height: var(--card-h);
  }

  .team__card--video {
    height: var(--card-h);
  }

  .team__viewport {
    -webkit-mask-image: none;
    mask-image: none;
  }

  .team__quote--lead {
    font-size: 22px;
  }

  .team__play {
    width: 56px;
    height: 56px;
  }

  .team__play svg {
    width: 50px;
    height: 50px;
  }
}
</style>
