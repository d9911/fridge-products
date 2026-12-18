# Changelog

## 2.0.0

- Kept the 2022 Express + Handlebars app as `apps/legacy`: same database and photos, Bootstrap 5 built by Gulp 5, edit in a modal, dark theme, ownership checks on the server, fixed table joins and login crash.

- Rewrote the project as two apps: `apps/api` (Express 5, TypeScript, zod, PostgreSQL) and `apps/web` (React 19, Vite, Feature-Sliced Design).
- New look: a products dashboard with KPI cards, expiry timeline, category ring, intake trend and a freshness bar.
- Light and dark themes, saved between visits; Russian and English.
- Expiry dates, quantity and price per product (a new migration; old migrations are untouched).
- Only the owner (or the admin) can edit and eat a product, checked on the server.
- Add and edit in a modal, search by name, filter by category and freshness; filters live in the URL.
- Photo upload with type and size checks; the file is deleted with its product.
- Passwords hashed with bcrypt, sessions stored in PostgreSQL, session id renewed on sign-in.
- SMTP credentials and the session secret moved to environment variables; the welcome email no longer contains the password.
- Docker Compose for PostgreSQL, the API and nginx; a root Makefile; CI on Node.js 26.

## 1.0.0 (2022)

- Express, Handlebars and Sequelize app: products, categories, sign-up and sign-in.
