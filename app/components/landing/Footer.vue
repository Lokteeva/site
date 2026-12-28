<template>
  <footer id="footer" class="footer mt-120">
    <div class="footer__container">
      <img
        src="/image/footer/logo-footer.png"
        alt="Centicore Group"
        class="footer__logo"
        loading="lazy"
      />

      <div class="footer__grid">
        <nav
          v-for="col in navColumns"
          :key="col.title"
          class="footer__nav"
          :class="`footer__nav--${col.area}`"
        >
          <p class="footer__heading text-somic-20 fw600">{{ col.title }}</p>
          <ul class="footer__list">
            <li v-for="link in col.links" :key="link.label">
              <NuxtLink :to="link.to" class="footer__link text-somic-14">
                {{ link.label }}
                <svg v-if="link.external" class="svg24" aria-hidden="true">
                  <use href="#icon-arrow-up" />
                </svg>
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <div class="footer__legal">
          <p class="footer__heading text-somic-20 fw600">Юридические лица</p>
          <div class="footer__legal-cols text-somic-14">
            <div
              v-for="entity in legalEntities"
              :key="entity.name"
              class="footer__legal-col"
            >
              <p class="footer__legal-name">{{ entity.name }}</p>
              <p
                v-for="line in entity.lines"
                :key="line"
                class="footer__legal-line"
              >
                {{ line }}
              </p>
            </div>
          </div>
        </div>

        <div class="footer__contacts">
          <p class="footer__heading text-somic-20 fw600">Контакты</p>
          <a
            href="tel:+74951616111"
            class="footer__link footer__link--plain text-somic-14"
            >+7 (495) 161-61-11</a
          >
          <a
            href="mailto:hq@centicore.ru"
            class="footer__link footer__link--plain text-somic-14"
            >hq@centicore.ru</a
          >
        </div>

        <div class="footer__career">
          <p class="footer__heading text-somic-20 fw600">
            Карьера
            <svg class="svg24" aria-hidden="true">
              <use href="#icon-arrow-up" />
            </svg>
          </p>

          <ul class="footer__list">
            <li>
              <NuxtLink to="/hr/vacancies" class="footer__link text-somic-14">
                Вакансии
                <svg class="svg16" aria-hidden="true">
                  <use href="#icon-arrow-up" />
                </svg>
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/hr/referral" class="footer__link text-somic-14">
                Реферальная программа
                <svg class="svg16" aria-hidden="true">
                  <use href="#icon-arrow-up" />
                </svg>
              </NuxtLink>
            </li>
          </ul>
        </div>

        <div class="footer__banner">
          <p class="footer__banner-text">
            Помогаем вам соответствовать технологическим требованиям завтрашнего
            дня
          </p>
          <UiKitButton variant="hero" size="lg" uppercase to="/contacts">
            Оставить заявку
            <svg class="svg24" aria-hidden="true">
              <use href="#icon-arrow-up" />
            </svg>
          </UiKitButton>
          <!-- Картинка теперь здесь: после кнопки, но внутри баннера -->
          <img
            src="/image/main/10.png"
            alt=""
            class="footer__banner-img"
            loading="lazy"
          />
        </div>

        <div class="footer__bottom">
          <ul class="footer__socials">
            <li v-for="social in socials" :key="social.icon">
              <a
                :href="social.href"
                target="_blank"
                rel="noopener"
                :aria-label="social.label"
                class="footer__social"
              >
                <svg :class="social.iconClass" aria-hidden="true">
                  <use :href="`#${social.icon}`" />
                </svg>
              </a>
            </li>
          </ul>

          <div class="footer__certs">
            <svg class="footer__social-icon--sk" aria-hidden="true">
              <use href="#icon-sk" />
            </svg>

            <svg
              v-for="cert in certs"
              :key="cert"
              class="footer__cert"
              aria-hidden="true"
            >
              <use :href="`#icon-${cert}`" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
interface FooterLink {
  label: string;
  to: string;
  external?: boolean;
}

interface NavColumn {
  title: string;
  area: string;
  links: FooterLink[];
}

const navColumns: NavColumn[] = [
  {
    title: "О нас",
    area: "about",
    links: [
      { label: "Наша история", to: "/about/history" },
      { label: "Клиенты", to: "/about/clients" },
      { label: "Партнёры", to: "/about/partners" },
      { label: "Документы", to: "/about/docs" },
      { label: "ИТ-аккредитация", to: "/about/accreditation" },
    ],
  },
  {
    title: "Услуги",
    area: "services",
    links: [
      { label: "Разработка моб приложений", to: "/services/mobile" },
      { label: "Внедрение 1С", to: "/services/1c" },
      { label: "Платформенный инжиниринг", to: "/services/platform" },
      { label: "Консалтинг и бизнес-аналитика", to: "/services/consulting" },
      { label: "WEB приложения", to: "/services/web" },
      { label: "Продажа оборудования", to: "/services/hardware" },
      { label: "Поставка лицензий", to: "/services/licenses" },
      { label: "Выделенные центры разработки", to: "/services/odc" },
      { label: "Проектная разработка", to: "/services/projects" },
    ],
  },
  {
    title: "Продукты",
    area: "products",
    links: [
      { label: "Шторм Сообщения", to: "/products/messages" },
      { label: "Шторм Платежи", to: "/products/payments" },
      { label: "Штормчейн", to: "/products/crm" },
    ],
  },
  {
    title: "Пресс-центр",
    area: "press",
    links: [
      { label: "Блог", to: "/press/blog" },
      { label: "Новости", to: "/press" },
      { label: "Медиа-кит", to: "/press/mediakit" },
    ],
  },
];

const legalEntities = [
  {
    name: "ООО «ОСК — ЮГ»",
    lines: [
      "ИНН: 7703046772",
      "КПП: 771401001",
      "ОКВЭД: 62.01",
      "Код ИТ деятельности 1.01",
      "Код ИТ деятельности 2.01",
      "",
      "127015, г. Москва, вн.тер.г. муниципальный округ Беговой, проезд Бумажный, д. 19, помещ. 7/3В".toUpperCase(),
    ],
  },
  {
    name: "ООО «СЕНТИКОР СОЛЮШНС»",
    lines: [
      "ИНН: 9709032707",
      "КПП: 771401001",
      "ОКВЭД: 62.01",
      "Код ИТ деятельности 1.01",
      "Код ИТ деятельности 2.01",
      "",
      "127015, г. Москва, вн.тер.г. муниципальный округ Беговой, проезд Бумажный, д. 19, помещ. 7/5В".toUpperCase(),
    ],
  },
];

interface Social {
  icon: string;
  href: string;
  label: string;
  iconClass: string;
}

const socials: Social[] = [
  {
    icon: "icon-tg",
    href: "https://t.me/centicore",
    label: "Telegram",
    iconClass: "footer__social-icon--tg",
  },
  {
    icon: "icon-vk",
    href: "https://vk.com/centicore",
    label: "ВКонтакте",
    iconClass: "footer__social-icon--vk",
  },
  {
    icon: "icon-vk-video",
    href: "https://vk-video.com/@centicore",
    label: "vk-video",
    iconClass: "footer__social-icon--vk-video",
  },
  {
    icon: "icon-hh",
    href: "https://hh.ru/employer/centicore",
    label: "HeadHunter",
    iconClass: "footer__social-icon--hh",
  },
  {
    icon: "icon-habr",
    href: "https://habr.com/ru/companies/centicore/",
    label: "Хабр",
    iconClass: "footer__social-icon--habr",
  },
  {
    icon: "icon-vc",
    href: "https://vc.ru/u/centicore",
    label: "VC.ru",
    iconClass: "footer__social-icon--vc",
  },
];

const certs = ["iso1", "iso3", "iso2"];
</script>

<style scoped>
.footer {
  background: black;

  color: var(--color-bg-white);
  border-radius: var(--radius-lg) var(--radius-lg) 0 0;
  overflow: hidden;
}

.footer__container {
  max-width: calc(1440px - 2 * var(--space-xl));
  margin: 0 auto;
  padding: 90px var(--space-xl) 100px;
}

.footer__logo {
  display: block;
  width: 100%;
  height: auto;
  margin-bottom: 60px;
}

.footer__grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  grid-template-areas:
    "about   services products press"
    "legal   legal    contacts career"
    "legal   legal    banner   banner"
    "bottom  bottom   bottom   bottom";
  column-gap: 40px;
  row-gap: 56px;
  align-items: start;
}

.footer__nav--about {
  grid-area: about;
}
.footer__nav--services {
  grid-area: services;
}
.footer__nav--products {
  grid-area: products;
}
.footer__nav--press {
  grid-area: press;
}

.footer__legal {
  grid-area: legal;
}
.footer__contacts {
  grid-area: contacts;
}
.footer__career {
  grid-area: career;
}
.footer__banner {
  grid-area: banner;
}
.footer__social {
  grid-area: social;
}
.footer__certs {
  grid-area: certs;
}

.footer__heading {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 0 0 16px;
  color: var(--color-bg-white);
}

.footer__list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.footer__link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--color-grey-light);
  text-decoration: none;
  transition: color 0.2s ease;
}

.footer__link:hover {
  color: var(--color-bg-white);
}

.footer__link--plain {
  display: block;
  margin-bottom: 8px;
}

.footer__legal-cols {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 32px;
}

.footer__legal-name {
  margin: 0 0 12px;
  color: var(--color-grey-light);
}

.footer__legal-line {
  margin: 0 0 6px;
  color: var(--color-grey-light);
}

.footer__banner {
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 52px;
  padding: 24px;
  border-radius: var(--radius-lg);
  background: blue;
}

.footer__banner-img {
  position: absolute;
  right: 0;
  bottom: -15%;
  height: 100%;
  width: auto;
  pointer-events: none;
  user-select: none;
}

.footer__banner-text {
  margin: 0;
  max-width: 420px;
  font-family: var(--font-somic);
  font-size: clamp(24px, 1.6vw, 26px);
  line-height: 1.3;
  font-weight: 700;
  color: var(--color-bg-white);
}

.footer__bottom {
  grid-area: bottom;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.footer__socials {
  display: flex;
  align-items: center;
  gap: 20px;
  margin: 0;
  padding: 0;
  list-style: none;
  height: 40px;
}

.footer__social {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-bg-white);
  transition: opacity 0.2s ease;
}

.footer__social:hover {
  opacity: 0.7;
}

.footer__certs {
  display: flex;
  align-items: center;
  gap: 20px;
}

.footer__cert {
  width: 46px;
  height: 46px;
  flex-shrink: 0;
}

.footer__social-icon--tg,
.footer__social-icon--vk {
  width: 32px;
  height: 32px;
}

.footer__social-icon--vk-video {
  width: 32px;
  height: auto;
}

.footer__social-icon--hh {
  width: 27px;
  height: auto;
}

.footer__social-icon--habr {
  width: 27px;
  height: auto;
}

.footer__social-icon--vc {
  width: 17px;
  height: auto;
}

.footer__social-icon--sk {
  width: 60px;
  height: 46px;
}

@media (max-width: 1024px) {
  .footer__container {
    padding: 32px var(--space-xl) 40px;
  }

  .footer__grid {
    grid-template-columns: 1fr;
    grid-template-areas:
      "about"
      "services"
      "products"
      "press"
      "contacts"
      "career"
      "legal"
      "banner"
      "bottom";
    row-gap: 32px;
  }

  .footer__legal-cols {
    grid-template-columns: 1fr;
  }

  .footer__banner {
    gap: 95px;
  }

  .footer__bottom {
    flex-direction: column;
    align-items: flex-start;
    gap: 24px;
  }

  .footer__certs {
    /* justify-content: space-between; */
    width: 100%;
  }
}

@media (max-width: 480px) {
  .footer__banner-img {
    right: -15%;
    bottom: -5%;
    width: auto;
    height: 70%;
  }

  .footer__logo {
    width: 200%;
    margin: 0 0 60px -96%;
  }
}

@media (min-width: 1441px) {
  .footer {
    width: 100vw;
    margin-left: calc(50% - 50vw);
  }
}
</style>
