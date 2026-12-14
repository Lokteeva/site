<template>
  <section id="team" class="team mt-120">
    <UiKitHrTitleBlock
      v-reveal
      class="fade-in"
      top-text="Команда"
      title="За технологиями"
      subtitle="стоят люди"
    />

    <div v-reveal class="team__marquee mt-64 fade-in">
      <div class="team__track">
        <article
          v-for="(item, i) in doubledItems"
          :key="`${item.id}-${i}`"
          class="team__card"
          :class="{ 'team__card--video': item.type === 'video' }"
        >
          <!-- Видео-карточка -->
          <template v-if="item.type === 'video'">
            <p class="team__quote team__quote--video">{{ item.text }}</p>
            <div class="team__video">
              <img
                :src="item.image"
                :alt="item.name"
                class="team__video-img"
                loading="lazy"
              />
              <button class="team__play" aria-label="Смотреть видео">
                <svg viewBox="0 0 24 24" class="team__play-icon">
                  <path d="M8 5v14l11-7z" fill="currentColor" />
                </svg>
              </button>
            </div>
          </template>

          <!-- Текстовая карточка -->
          <template v-else>
            <p
              class="team__quote"
              :class="{ 'team__quote--lead': item.lead }"
            >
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
          </template>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface ReviewItem {
  id: number
  type?: 'video' | 'text'
  lead?: boolean
  text: string
  name: string
  role?: string
  avatar?: string
  image?: string
}

const items: ReviewItem[] = [
  {
    id: 1,
    type: 'video',
    text: 'Лучшая компания, с которой посчастливилось поработать. Рекомендую!',
    name: 'Дмитрий Соколов',
    image: '/image/img/1.jpg',
  },
  {
    id: 2,
    text: 'Компания создает условия, в которых хочется расти вместе с продуктом. Крутые эксперты рядом, современное внимание к качеству — то, что нужно для сильной карьеры.',
    name: 'Иван Иванов',
    role: 'Менеджер',
    avatar: '/image/img/avatar-1.jpg',
  },
  {
    id: 3,
    lead: true,
    text: 'Работа в этой компании дает уникальную свободу для роста',
    name: 'Иван Иванов',
    role: 'Менеджер',
    avatar: '/image/img/avatar-2.jpg',
  },
  {
    id: 4,
    text: 'Компания создает условия, в которых хочется расти вместе с продуктом. Крутые эксперты рядом, современное внимание к качеству — это именно то, что нужно для сильной карьеры.',
    name: 'Иван Иванов',
    role: 'Менеджер',
    avatar: '/image/img/avatar-1.jpg',
  },
  {
    id: 5,
    text: 'Здесь ценят инициативу и дают пространство для своих решений. За полгода вырос от джуна до ведущего разработчика.',
    name: 'Анна Петрова',
    role: 'Разработчик',
    avatar: '/image/img/avatar-2.jpg',
  },
  {
    id: 6,
    text: 'Атмосфера открытости и поддержка на каждом этапе. Не страшно предлагать идеи и браться за сложные задачи.',
    name: 'Сергей Морозов',
    role: 'Аналитик',
    avatar: '/image/img/avatar-1.jpg',
  },
]

// дублируем список для бесшовной ленты
const doubledItems = [...items, ...items]
</script>

<style scoped>
.team {
  padding: 0 var(--space-xl);
}

/* ---------- Лента ---------- */
.team__marquee {
  overflow: hidden;
  /* маска: прозрачность по краям, как в макете */
  -webkit-mask-image: linear-gradient(
    to right,
    transparent,
    #000 8%,
    #000 92%,
    transparent
  );
  mask-image: linear-gradient(
    to right,
    transparent,
    #000 8%,
    #000 92%,
    transparent
  );
}

.team__track {
  display: flex;
  gap: var(--space-xs);
  width: max-content;
  animation: team-scroll 40s linear infinite;
}

/* пауза при наведении — чтобы можно было спокойно почитать */
.team__marquee:hover .team__track {
  animation-play-state: paused;
}

@keyframes team-scroll {
  from {
    transform: translateX(0);
  }
  /* сдвиг на длину одной половины списка (минус один gap) */
  to {
    transform: translateX(calc(-50% - var(--space-sm) / 2));
  }
}

@media (prefers-reduced-motion: reduce) {
  .team__track {
    animation: none;
  }
}

/* ---------- Карточки ---------- */
.team__card {
  width: 327px;
  aspect-ratio: 327 / 436;
  /* min-height: 300px; */
  display: flex;
  flex-direction: column;
  padding: var(--space-md);
  border-radius: var(--radius-lg);
  background: var(--color-bg-white);
  box-shadow: 0 2px 12px rgba(16, 24, 40, 0.04);
  /* flex-shrink: 0; */
}

.team__card--video {
  background: var(--color-gray-900);
  color: var(--color-bg-white);
  gap: var(--space-xs);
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
  border-radius: var(--radius-md);
  overflow: hidden;
}

.team__video-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.team__play {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 56px;
  height: 56px;
  border: none;
  border-radius: 50%;
  background: var(--color-bg-white);
  color: var(--color-text-heading);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s;
}

.team__play:hover {
  transform: translate(-50%, -50%) scale(1.08);
}

.team__play-icon {
  width: 24px;
  height: 24px;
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

/* ---------- Адаптив ---------- */
@media (max-width: 1024px) {
  .team__card {
    width: 280px;
    min-height: 260px;
  }

  .team__quote--lead {
    font-size: 22px;
  }
}
</style>
