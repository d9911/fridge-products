<div align="center">
  <img src="../apps/web/public/favicon.svg" width="96" height="96" alt="Logotipo de Fridge">

  # Fridge

  **Qué hay en tu nevera y qué comer primero.**

  Un panel de productos con fechas de caducidad, valor del stock y gráficos, en tema claro y oscuro.

  [English](../README.md) · [Русский](README.ru.md) · [Español](README.es.md) · [한국어](README.ko.md)

  [![Ejecutar](https://img.shields.io/badge/Ejecutar-make%20dev-01d4e5?style=for-the-badge&labelColor=131619)](#inicio-rápido)
  [![CI](https://github.com/d9911/fridge-products/actions/workflows/ci.yml/badge.svg)](https://github.com/d9911/fridge-products/actions/workflows/ci.yml)
  [![Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-4e49ff)](../LICENSE)

  ![React](https://img.shields.io/badge/React%2019-149ECA?logo=react&logoColor=white)
  ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
  ![Express](https://img.shields.io/badge/Express%205-222222?logo=express&logoColor=white)
  ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)
  ![Handlebars](https://img.shields.io/badge/Handlebars-000000?logo=handlebarsdotjs&logoColor=white)
  ![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)

</div>

![Panel de Fridge, tema oscuro](images/dashboard-en-dark.jpg)

## Qué ofrece

- Resumen: stock, lo que caduca pronto, lo que se ha estropeado y el valor del stock.
- Calendario de caducidad de 14 días, anillo de categorías, entradas de 30 días y barra de frescura.
- «Cómete esto primero»: lo que caduca en los próximos 3 días.
- Lista de productos con búsqueda y filtros por categoría y frescura; añadir y editar en un diálogo.
- Cuentas: solo puedes editar y comerte tus propios productos; el servidor lo comprueba.
- Tema claro y oscuro, ruso e inglés. La elección se guarda en el navegador.

## Vista previa

| | |
| --- | --- |
| ![Resumen · claro · ruso](images/dashboard-ru-light.jpg) | ![Productos · oscuro · inglés](images/products-en-dark.jpg) |
| Resumen · claro · ruso | Productos · oscuro · inglés |
| ![Productos · claro · ruso](images/products-ru-light.jpg) | ![Fridge 2022 · escritorio](images/legacy-ru-dark.jpg) |
| Productos · claro · ruso | Fridge 2022 · escritorio |

<p align="center">
  <img src="images/phone-en-dark.jpg" width="24%" alt="Móvil · oscuro">
  <img src="images/phone-ru-light.jpg" width="24%" alt="Móvil · claro">
  <img src="images/legacy-phone-dark.jpg" width="24%" alt="Fridge 2022 · móvil">
  <br>
  <sub>Móvil · oscuro · Móvil · claro · Fridge 2022 · móvil</sub>
</p>

## Tecnologías

| Capa | Tecnologías |
| --- | --- |
| **Aplicación web** | ![React 19](https://img.shields.io/badge/React%2019-149ECA?logo=react&logoColor=white) ![TypeScript 6](https://img.shields.io/badge/TypeScript%206-3178C6?logo=typescript&logoColor=white) ![Vite 8](https://img.shields.io/badge/Vite%208-646CFF?logo=vite&logoColor=white) ![TanStack Query](https://img.shields.io/badge/TanStack%20Query-FF4154?logo=reactquery&logoColor=white) ![React Router](https://img.shields.io/badge/React%20Router-CA4245?logo=reactrouter&logoColor=white) ![SCSS modules](https://img.shields.io/badge/SCSS%20modules-CC6699?logo=sass&logoColor=white) ![Feature-Sliced Design](https://img.shields.io/badge/Feature--Sliced%20Design-6C5CE7) |
| **API** | ![Node.js 24+](https://img.shields.io/badge/Node.js%2024+-5FA04E?logo=nodedotjs&logoColor=white) ![Express 5](https://img.shields.io/badge/Express%205-222222?logo=express&logoColor=white) ![zod 4](https://img.shields.io/badge/zod%204-3E67B1?logo=zod&logoColor=white) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white) ![Sequelize CLI](https://img.shields.io/badge/Sequelize%20CLI-52B0E7?logo=sequelize&logoColor=white) ![Multer](https://img.shields.io/badge/Multer-222222) ![Nodemailer](https://img.shields.io/badge/Nodemailer-22B573) |
| **Versión heredada (2022)** | ![Express 4](https://img.shields.io/badge/Express%204-222222?logo=express&logoColor=white) ![Handlebars](https://img.shields.io/badge/Handlebars-000000?logo=handlebarsdotjs&logoColor=white) ![Bootstrap 5](https://img.shields.io/badge/Bootstrap%205-7952B3?logo=bootstrap&logoColor=white) ![Gulp 5](https://img.shields.io/badge/Gulp%205-CF4647?logo=gulp&logoColor=white) ![Sass](https://img.shields.io/badge/Sass-CC6699?logo=sass&logoColor=white) |
| **Calidad** | ![Vitest](https://img.shields.io/badge/Vitest-6E9F18?logo=vitest&logoColor=white) ![node:test](https://img.shields.io/badge/node:test-5FA04E?logo=nodedotjs&logoColor=white) ![ESLint](https://img.shields.io/badge/ESLint-4B32C3?logo=eslint&logoColor=white) ![Prettier](https://img.shields.io/badge/Prettier-1A2B34?logo=prettier&logoColor=white) ![Steiger](https://img.shields.io/badge/Steiger-6C5CE7) ![Playwright](https://img.shields.io/badge/Playwright-2EAD33?logo=playwright&logoColor=white) |
| **Ejecución y despliegue** | ![Docker Compose](https://img.shields.io/badge/Docker%20Compose-2496ED?logo=docker&logoColor=white) ![nginx](https://img.shields.io/badge/nginx-009639?logo=nginx&logoColor=white) ![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-2088FF?logo=githubactions&logoColor=white) ![Make](https://img.shields.io/badge/Make-6D00CC?logo=gnu&logoColor=white) |

## Estructura del proyecto

```text
fridge-products/
├── apps/
│   ├── api/                 # API REST con Express 5 y TypeScript
│   │   ├── src/             # app, configuración, base de datos, sesiones, subidas
│   │   │   └── modules/     # un router por recurso: auth, categories, products
│   │   └── db/              # migraciones y seeders de Sequelize CLI
│   ├── web/                 # React 19 + Vite, Feature-Sliced Design
│   │   ├── public/          # favicon, icono táctil, vista previa social
│   │   └── src/
│   │       ├── app/         # router, layouts, providers, tokens de diseño
│   │       ├── pages/       # resumen, productos, acceso, 404
│   │       ├── widgets/     # barra lateral, KPI, gráficos, tablas
│   │       ├── features/    # acceso, diálogo de producto, comer, filtros, tema, idioma
│   │       ├── entities/    # producto, categoría, sesión
│   │       └── shared/      # cliente HTTP, configuración, i18n, UI, gráficos
│   └── legacy/              # la app de 2022: Express 4 + Handlebars
│       ├── views/           # plantillas Handlebars
│       ├── assets/          # SCSS y JS del navegador, compilados con Gulp
│       └── gulpfile.js      # build: Bootstrap + SCSS → public/
├── deploy/compose.yaml      # Docker Compose: db, api, web, legacy
├── docs/                    # traducciones, changelog, capturas, tarea original
├── Makefile                 # todos los comandos en un sitio
└── LICENSE                  # Apache 2.0
```

La API completa y la configuración están en el [README en inglés](../README.md).

## Inicio rápido

Necesitas Node.js 24 o superior, Docker y `make`.

```bash
make install
make db migrate seed
make dev
```

Abre http://localhost:5174 e inicia sesión como `demo@fridge.local` con la contraseña `demo`.

Toda la aplicación en contenedores: `make up` (http://localhost:8081), y `make down` para pararla. `make check` ejecuta tipos, ESLint, Prettier, las reglas FSD y las pruebas, igual que CI.

## Fridge 2022: la versión heredada

La primera versión de 2022 (Express, Handlebars, Bootstrap, Gulp) sigue funcionando en `apps/legacy`, con la misma base de datos y las mismas fotos. `make legacy` la abre en http://localhost:3005.

![Fridge 2022](images/legacy-ru-light.jpg)

## Licencia

[Apache 2.0](../LICENSE) · © 2022–2026 d9911.
