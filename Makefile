# Fridge: one entry point. Each app keeps its own package.json and scripts;
# this file only orchestrates them. Run `make` to see the commands.

COMPOSE := docker compose -f deploy/compose.yaml
APPS    := apps/api apps/web apps/legacy
TS_APPS := apps/api apps/web

.DEFAULT_GOAL := help
.PHONY: help install dev db db-stop migrate seed api web legacy up down logs build check lint typecheck test format clean

help: ## Show this list
	@grep -E '^[a-z-]+:.*## ' $(MAKEFILE_LIST) | awk -F':.*## ' '{printf "  \033[36m%-10s\033[0m %s\n", $$1, $$2}'

install: ## Install dependencies of every app
	@for app in $(APPS); do echo "→ $$app"; npm ci --prefix $$app || exit 1; done

dev: db migrate ## Postgres in Docker; API, web and legacy with hot reload (http://localhost:5174, :3005)
	@test -f apps/legacy/.env || cp apps/legacy/.env.example apps/legacy/.env
	@$(MAKE) -j3 api web legacy

db: ## Start only Postgres (port 5436)
	@test -f apps/api/.env || cp apps/api/.env.example apps/api/.env
	$(COMPOSE) up -d --wait db

db-stop: ## Stop Postgres
	$(COMPOSE) stop db

migrate: ## Apply pending migrations
	npm run db:migrate --prefix apps/api

seed: ## Fill the database with categories, an admin and the demo fridge
	npm run db:seed --prefix apps/api

api:
	npm run dev --prefix apps/api

web:
	npm run dev --prefix apps/web

legacy: ## Only the 2022 Handlebars app (http://localhost:3005)
	npm run dev --prefix apps/legacy

up: ## Build and run the whole stack in Docker (web :8081, legacy :3005)
	$(COMPOSE) up -d --build --wait

down: ## Stop the Docker stack
	$(COMPOSE) down

logs: ## Follow logs of the Docker stack
	$(COMPOSE) logs -f

build: ## Production build of every app (legacy: Gulp assets)
	@for app in $(APPS); do npm run build --prefix $$app || exit 1; done

lint: ## ESLint everywhere, plus the FSD linter (steiger) for the web app
	@for app in $(APPS); do npm run lint --prefix $$app || exit 1; done

typecheck: ## TypeScript in the API and the web app
	@for app in $(TS_APPS); do npm run typecheck --prefix $$app || exit 1; done

test: ## Unit tests (Vitest)
	@for app in $(APPS); do npm test --prefix $$app || exit 1; done

check: typecheck lint test ## Everything CI runs

format: ## Prettier and ESLint autofix in every app
	@for app in $(APPS); do npm run format --prefix $$app || exit 1; done

clean: ## Remove node_modules and build output
	rm -rf $(addsuffix /node_modules,$(APPS)) $(addsuffix /dist,$(APPS))
