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

![Panel de Fridge, tema oscuro](images/dashboard-en-dark.jpg)

## Qué ofrece

- Resumen: stock, lo que caduca pronto, lo que se ha estropeado y el valor del stock.
- Calendario de caducidad de 14 días, anillo de categorías, entradas de 30 días y barra de frescura.
- «Cómete esto primero»: lo que caduca en los próximos 3 días.
- Lista de productos con búsqueda y filtros por categoría y frescura; añadir y editar en un diálogo.
- Cuentas: solo puedes editar y comerte tus propios productos; el servidor lo comprueba.
- Tema claro y oscuro, ruso e inglés. La elección se guarda en el navegador.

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

## Estructura

`apps/api` es Express 5 con TypeScript, zod y PostgreSQL; las migraciones usan Sequelize CLI. `apps/web` es React 19 con Vite, organizado según [Feature-Sliced Design](https://feature-sliced.design). Los gráficos son SVG y CSS, sin librerías. Toda la API y la configuración están en el [README en inglés](../README.md).

## Licencia

[Apache 2.0](../LICENSE) · © 2022–2026 d9911.
