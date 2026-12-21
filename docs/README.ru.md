<div align="center">
  <img src="../apps/web/public/favicon.svg" width="96" height="96" alt="Логотип Fridge">

  # Fridge

  **Что лежит в холодильнике и что съесть первым.**

  Панель продуктов со сроками годности, стоимостью запасов и графиками, в светлой и тёмной теме.

  [English](../README.md) · [Русский](README.ru.md) · [Español](README.es.md) · [한국어](README.ko.md)

  [![Запуск](https://img.shields.io/badge/%D0%97%D0%B0%D0%BF%D1%83%D1%81%D0%BA-make%20dev-01d4e5?style=for-the-badge&labelColor=131619)](#быстрый-старт)
  [![CI](https://github.com/d9911/fridge-products/actions/workflows/ci.yml/badge.svg)](https://github.com/d9911/fridge-products/actions/workflows/ci.yml)
  [![Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-4e49ff)](../LICENSE)

  ![React](https://img.shields.io/badge/React%2019-149ECA?logo=react&logoColor=white)
  ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
  ![Express](https://img.shields.io/badge/Express%205-222222?logo=express&logoColor=white)
  ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)
  ![Handlebars](https://img.shields.io/badge/Handlebars-000000?logo=handlebarsdotjs&logoColor=white)
  ![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)

</div>

![Панель Fridge, светлая тема](images/dashboard-ru-light.jpg)

## Что умеет

| Обзор | Продукты | Аккаунт |
| --- | --- | --- |
| Запасы, что скоро истечёт, что испортилось и сколько всё стоит. | Поиск, фильтры по категории и свежести, добавление и правка в окне. | Регистрация и вход. Менять и съедать можно только свои продукты. |

- Сроки годности на 14 дней вперёд, кольцо категорий, поступления за 30 дней и полоса свежести.
- «Съесть в первую очередь»: продукты, которые истекают в ближайшие 3 дня.
- Фото продукта; без фото показывается плитка категории.
- Светлая и тёмная тема, русский и английский. Выбор сохраняется в браузере.
- Работает на телефоне, с клавиатуры и с экранным диктором.

<p align="center">
  <img src="images/products-ru-light.jpg" width="62%" alt="Список продуктов">
  <img src="images/phone-en-dark.jpg" width="22%" alt="Панель на телефоне, тёмная тема">
</p>

## Превью

| | |
| --- | --- |
| ![Обзор · светлая · русский](images/dashboard-ru-light.jpg) | ![Продукты · тёмная · английский](images/products-en-dark.jpg) |
| Обзор · светлая · русский | Продукты · тёмная · английский |
| ![Продукты · светлая · русский](images/products-ru-light.jpg) | ![Fridge 2022 · компьютер](images/legacy-ru-dark.jpg) |
| Продукты · светлая · русский | Fridge 2022 · компьютер |

<p align="center">
  <img src="images/phone-en-dark.jpg" width="24%" alt="Телефон · тёмная">
  <img src="images/phone-ru-light.jpg" width="24%" alt="Телефон · светлая">
  <img src="images/legacy-phone-dark.jpg" width="24%" alt="Fridge 2022 · телефон">
  <br>
  <sub>Телефон · тёмная · Телефон · светлая · Fridge 2022 · телефон</sub>
</p>

## Технологии

| Слой | Технологии |
| --- | --- |
| **Веб-приложение** | ![React 19](https://img.shields.io/badge/React%2019-149ECA?logo=react&logoColor=white) ![TypeScript 6](https://img.shields.io/badge/TypeScript%206-3178C6?logo=typescript&logoColor=white) ![Vite 8](https://img.shields.io/badge/Vite%208-646CFF?logo=vite&logoColor=white) ![TanStack Query](https://img.shields.io/badge/TanStack%20Query-FF4154?logo=reactquery&logoColor=white) ![React Router](https://img.shields.io/badge/React%20Router-CA4245?logo=reactrouter&logoColor=white) ![SCSS modules](https://img.shields.io/badge/SCSS%20modules-CC6699?logo=sass&logoColor=white) ![Feature-Sliced Design](https://img.shields.io/badge/Feature--Sliced%20Design-6C5CE7) |
| **API** | ![Node.js 24+](https://img.shields.io/badge/Node.js%2024+-5FA04E?logo=nodedotjs&logoColor=white) ![Express 5](https://img.shields.io/badge/Express%205-222222?logo=express&logoColor=white) ![zod 4](https://img.shields.io/badge/zod%204-3E67B1?logo=zod&logoColor=white) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white) ![Sequelize CLI](https://img.shields.io/badge/Sequelize%20CLI-52B0E7?logo=sequelize&logoColor=white) ![Multer](https://img.shields.io/badge/Multer-222222) ![Nodemailer](https://img.shields.io/badge/Nodemailer-22B573) |
| **Историческая версия (2022)** | ![Express 4](https://img.shields.io/badge/Express%204-222222?logo=express&logoColor=white) ![Handlebars](https://img.shields.io/badge/Handlebars-000000?logo=handlebarsdotjs&logoColor=white) ![Bootstrap 5](https://img.shields.io/badge/Bootstrap%205-7952B3?logo=bootstrap&logoColor=white) ![Gulp 5](https://img.shields.io/badge/Gulp%205-CF4647?logo=gulp&logoColor=white) ![Sass](https://img.shields.io/badge/Sass-CC6699?logo=sass&logoColor=white) |
| **Качество** | ![Vitest](https://img.shields.io/badge/Vitest-6E9F18?logo=vitest&logoColor=white) ![node:test](https://img.shields.io/badge/node:test-5FA04E?logo=nodedotjs&logoColor=white) ![ESLint](https://img.shields.io/badge/ESLint-4B32C3?logo=eslint&logoColor=white) ![Prettier](https://img.shields.io/badge/Prettier-1A2B34?logo=prettier&logoColor=white) ![Steiger](https://img.shields.io/badge/Steiger-6C5CE7) ![Playwright](https://img.shields.io/badge/Playwright-2EAD33?logo=playwright&logoColor=white) |
| **Запуск и поставка** | ![Docker Compose](https://img.shields.io/badge/Docker%20Compose-2496ED?logo=docker&logoColor=white) ![nginx](https://img.shields.io/badge/nginx-009639?logo=nginx&logoColor=white) ![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-2088FF?logo=githubactions&logoColor=white) ![Make](https://img.shields.io/badge/Make-6D00CC?logo=gnu&logoColor=white) |

## Структура проекта

```text
fridge-products/
├── apps/
│   ├── api/                 # REST API на Express 5 и TypeScript
│   │   ├── src/             # приложение, конфиг, пул БД, сессии, загрузки
│   │   │   └── modules/     # по роутеру на ресурс: auth, categories, products
│   │   └── db/              # миграции и сиды Sequelize CLI
│   ├── web/                 # React 19 + Vite, Feature-Sliced Design
│   │   ├── public/          # фавикон, иконка, превью для соцсетей
│   │   └── src/
│   │       ├── app/         # роутер, лейауты, провайдеры, токены дизайна
│   │       ├── pages/       # обзор, продукты, вход, 404
│   │       ├── widgets/     # сайдбар, KPI, графики, таблицы
│   │       ├── features/    # вход, диалог продукта, «съесть», фильтры, тема, язык
│   │       ├── entities/    # продукт, категория, сессия
│   │       └── shared/      # HTTP-клиент, конфиг, i18n, UI-кит, графики
│   └── legacy/              # версия 2022 года: Express 4 + Handlebars
│       ├── views/           # шаблоны Handlebars: лейаут, страницы, partials
│       ├── assets/          # SCSS и браузерный JS, собирает Gulp
│       └── gulpfile.js      # сборка: Bootstrap + SCSS → public/
├── deploy/compose.yaml      # Docker Compose: db, api, web, legacy
├── docs/                    # переводы, CHANGELOG, скриншоты, исходное ТЗ
├── Makefile                 # все команды в одном месте
└── LICENSE                  # Apache 2.0
```

## Быстрый старт

Нужны Node.js 24 или новее, Docker и `make`.

```bash
make install
make db migrate seed
make dev
```

Откройте http://localhost:5174 и войдите как `demo@fridge.local`, пароль `demo`. `make dev` поднимает PostgreSQL в Docker на порту 5436 и запускает API и веб с горячей перезагрузкой.

Весь стек в контейнерах, как на сервере:

```bash
make up      # http://localhost:8081, историческая версия на :3005
make down
```

| Команда | Что делает |
| --- | --- |
| `make dev` | PostgreSQL в Docker; API, веб и историческая версия с горячей перезагрузкой |
| `make legacy` | Только версия 2022 года на Handlebars |
| `make migrate` / `make seed` | Миграции / категории, администратор и демо-холодильник |
| `make up` / `make down` | Весь стек в Docker: nginx, API, историческая версия, PostgreSQL |
| `make check` | Типы, ESLint, Prettier, правила FSD и юнит-тесты, как в CI |
| `make build` | Боевые сборки |

Полный список: `make`.

## Fridge 2022: историческая версия

Первая версия 2022 года на Express, Handlebars и Bootstrap работает рядом с новой, в `apps/legacy`. Она читает и пишет ту же базу и те же фото: продукт, добавленный в одном приложении, виден в другом. Gulp собирает Bootstrap в палитре Fridge и копирует скрипты и шрифты.

В ней сохранены страницы 2022 года и всё исходное ТЗ: карточки с фото, добавление, правка в модальном окне Bootstrap без перезагрузки, «Съесть», поиск, категории, тёмная тема, которая переживает перезагрузку, и скрытые по умолчанию испорченные продукты. Старые ошибки исправлены: неверные связи таблиц, отсутствие проверки владельца на сервере и падение входа при незнакомой почте.

```bash
make legacy      # http://localhost:3005, после make db migrate seed
```

![Fridge 2022 на Handlebars](images/legacy-ru-light.jpg)

## API

Все маршруты, кроме health и входа, требуют сессию. Входные данные проверяет zod.

| Маршрут | Что делает |
| --- | --- |
| `POST /api/auth/register` · `login` · `logout` | Аккаунт и сессия |
| `GET /api/auth/me` | Текущий пользователь |
| `GET /api/categories` | Категории |
| `GET /api/products?q&category` | Продукты с владельцем, категорией и `canManage` |
| `POST /api/products` | Добавить продукт (multipart, `image` по желанию) |
| `PATCH /api/products/:id` | Изменить свой продукт |
| `DELETE /api/products/:id` | Съесть свой продукт |
| `GET /api/health` | Проверка работы |

На чужой продукт сервер отвечает 403, даже если известен его id. Первый пользователь в базе считается администратором и может управлять всеми продуктами.

## Настройка

Все переменные перечислены в `apps/api/.env.example`. В продакшене задайте `SESSION_SECRET`, а за HTTPS ещё `COOKIE_SECURE=true`. `SMTP_URL` по желанию: с ним новые пользователи получают приветственное письмо.

Одна переменная включает и выключает функции веба без удаления кода:

```bash
VITE_FEATURE_PROFILE=production    # по умолчанию
VITE_FEATURE_PROFILE=development   # задано в apps/web/.env.development
```

Таблица функций: `apps/web/src/shared/config/features.ts`.

## Разработка

Веб построен по [Feature-Sliced Design](https://feature-sliced.design). Импорты идут только вниз по слоям, в чужой слайс только через его `index.ts`. ESLint запрещает глубокие импорты, [Steiger](https://github.com/feature-sliced/steiger) проверяет структуру. Графики на чистом SVG и CSS, без библиотек.

Исходное задание: [TZ.md](TZ.md), изменения: [CHANGELOG.md](CHANGELOG.md).

## Лицензия

[Apache 2.0](../LICENSE) · © 2022–2026 d9911.
