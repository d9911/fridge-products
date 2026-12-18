<div align="center">
  <img src="apps/web/public/favicon.svg" width="96" height="96" alt="Fridge logo">

  # Fridge

  **Know what is in your fridge and what to eat first.**

  A products dashboard with expiry dates, stock value and charts, in light and dark.

  [English](README.md) · [Русский](docs/README.ru.md) · [Español](docs/README.es.md) · [한국어](docs/README.ko.md)

  [![Run locally](https://img.shields.io/badge/Run%20locally-make%20dev-01d4e5?style=for-the-badge&labelColor=131619)](#quick-start)
  [![CI](https://github.com/d9911/fridge-products/actions/workflows/ci.yml/badge.svg)](https://github.com/d9911/fridge-products/actions/workflows/ci.yml)
  [![Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-4e49ff)](LICENSE)

  ![React](https://img.shields.io/badge/React%2019-149ECA?logo=react&logoColor=white)
  ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
  ![Sass](https://img.shields.io/badge/SCSS%20modules-CC6699?logo=sass&logoColor=white)
  ![Express](https://img.shields.io/badge/Express%205-222222?logo=express&logoColor=white)
  ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)
  ![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)
  ![FSD](https://img.shields.io/badge/Feature--Sliced%20Design-6C5CE7)
  ![Vite](https://img.shields.io/badge/Vite%208-646CFF?logo=vite&logoColor=white)
  ![TanStack Query](https://img.shields.io/badge/TanStack%20Query-FF4154?logo=reactquery&logoColor=white)
  ![React Router](https://img.shields.io/badge/React%20Router-CA4245?logo=reactrouter&logoColor=white)
  ![Zod](https://img.shields.io/badge/zod-3E67B1?logo=zod&logoColor=white)
  ![Sequelize](https://img.shields.io/badge/Sequelize-52B0E7?logo=sequelize&logoColor=white)
  ![Vitest](https://img.shields.io/badge/Vitest-6E9F18?logo=vitest&logoColor=white)
  ![nginx](https://img.shields.io/badge/nginx-009639?logo=nginx&logoColor=white)
  ![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-2088FF?logo=githubactions&logoColor=white)

  **Legacy app:** ![Handlebars](https://img.shields.io/badge/Handlebars-000000?logo=handlebarsdotjs&logoColor=white) ![Bootstrap](https://img.shields.io/badge/Bootstrap%205-7952B3?logo=bootstrap&logoColor=white) ![Gulp](https://img.shields.io/badge/Gulp%205-CF4647?logo=gulp&logoColor=white) ![Express 4](https://img.shields.io/badge/Express%204-222222?logo=express&logoColor=white)

</div>

![Fridge dashboard, dark theme](docs/images/dashboard-en-dark.jpg)

## What you get

| Overview | Products | Your account |
| --- | --- | --- |
| Stock, items expiring soon, spoiled food and stock value at a glance. | Search, category and freshness filters, add and edit in a dialog. | Sign up and sign in. You can edit and eat only your own products. |

- An expiry timeline for the next 14 days, a category ring, a 30-day intake trend and a freshness bar.
- "Eat these first": the products that expire within 3 days, soonest on top.
- Photos for products; without one, a category tile is shown.
- Light and dark themes, Russian and English. The choice is saved in the browser.
- Works on phones, with the keyboard and with a screen reader.

<p align="center">
  <img src="docs/images/dashboard-ru-light.jpg" width="62%" alt="Dashboard in Russian, light theme">
  <img src="docs/images/phone-en-dark.jpg" width="22%" alt="Dashboard on a phone, dark theme">
</p>

## Quick start

You need Node.js 24 or newer, Docker and `make`.

```bash
make install
make db migrate seed
make dev
```

Open http://localhost:5174 and sign in as `demo@fridge.local` with the password `demo`. `make dev` starts PostgreSQL in Docker on port 5436 and runs the API and the web app with hot reload.

To run the whole stack in containers, as it would run on a server:

```bash
make up      # http://localhost:8081, legacy on :3005
make down
```

| Command | What it does |
| --- | --- |
| `make dev` | PostgreSQL in Docker; API, web and the legacy app with hot reload |
| `make legacy` | Only the 2022 Handlebars app |
| `make migrate` / `make seed` | Apply migrations / add categories, an admin and the demo fridge |
| `make up` / `make down` | Full stack in Docker: nginx, API, legacy app, PostgreSQL |
| `make check` | Types, ESLint, Prettier, FSD rules and unit tests, like CI |
| `make build` | Production builds |

Run `make` for the full list.

## Fridge 2022: the legacy app

The first version, written in 2022 with Express, Handlebars and Bootstrap, still runs next to the new one, in `apps/legacy`. It reads and writes the same database and photos, so a product added in one app shows up in the other. Gulp compiles Bootstrap with the Fridge palette and copies the scripts and fonts.

It keeps the 2022 pages and covers the original task: cards with photos, add, edit in a Bootstrap modal without a reload, "Eat", search, categories, a dark theme that survives a reload, and spoiled food hidden by default. The old bugs are fixed: wrong table joins, no ownership check on the server, and a login crash for an unknown email.

```bash
make legacy      # http://localhost:3005, after make db migrate seed
```

![Fridge 2022, the Handlebars app](docs/images/legacy-ru-light.jpg)

## API

Every route except health and sign-in needs a session cookie. Input is validated with zod.

| Endpoint | What it does |
| --- | --- |
| `POST /api/auth/register` · `login` · `logout` | Account and session |
| `GET /api/auth/me` | The signed-in user |
| `GET /api/categories` | Categories |
| `GET /api/products?q&category` | Products with owner, category and `canManage` |
| `POST /api/products` | Add a product (multipart, optional `image`) |
| `PATCH /api/products/:id` | Edit your product |
| `DELETE /api/products/:id` | Eat your product |
| `GET /api/health` | Health check |

Someone else's product answers 403, even if you know its id. The first user in the database is the admin and may manage every product.

## Configuration

`apps/api/.env.example` lists every variable. In production set `SESSION_SECRET`, and `COOKIE_SECURE=true` behind HTTPS. `SMTP_URL` is optional: with it, new users get a welcome email.

One variable switches web features on or off without deleting code:

```bash
VITE_FEATURE_PROFILE=production    # default
VITE_FEATURE_PROFILE=development   # set in apps/web/.env.development
```

The table lives in `apps/web/src/shared/config/features.ts`.

## Develop

| Code | Responsibility |
| --- | --- |
| `apps/web/src/app/` | Router, layouts, providers, design tokens |
| `apps/web/src/pages/` | Overview, products, sign-in, not found |
| `apps/web/src/widgets/` | Sidebar, KPI row, charts, expiring list, products table |
| `apps/web/src/features/` | Auth, product dialog, eat, filters, theme, language |
| `apps/web/src/entities/` | Product, category, session: types, queries, small UI |
| `apps/web/src/shared/` | HTTP client, config, i18n, UI kit and charts, SCSS mixins |
| `apps/api/src/modules/` | One router per resource |
| `apps/api/db/` | Sequelize CLI migrations and seeders |
| `apps/legacy/` | The 2022 app: Express 4, Handlebars views, Bootstrap 5, Gulp |
| `deploy/` | Docker Compose for the full stack |

The web app follows [Feature-Sliced Design](https://feature-sliced.design). Imports go only down the layers and reach other slices through their `index.ts`. ESLint blocks deep imports, and [Steiger](https://github.com/feature-sliced/steiger) checks the layout. Charts are plain SVG and CSS, with no chart library.

The original task is in [docs/TZ.md](docs/TZ.md), and changes are in [docs/CHANGELOG.md](docs/CHANGELOG.md).

## License

[Apache 2.0](LICENSE) · © 2022–2026 d9911.
