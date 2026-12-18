FROM node:26-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY tsconfig*.json ./
COPY src ./src
RUN npm run build && npm prune --omit=dev

FROM node:26-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY package.json ./
COPY db ./db
RUN mkdir -p uploads && chown node:node uploads
USER node
EXPOSE 3004
HEALTHCHECK CMD wget -qO- http://localhost:3004/api/health || exit 1
# Migrations are idempotent: apply the pending ones, then start. Paths are flags: Node 26 reads an
# extensionless .sequelizerc as an ES module in this package, so there is none.
CMD ["sh", "-c", "node node_modules/sequelize-cli/lib/sequelize db:migrate --config db/config.js --migrations-path db/migrations && node dist/main.js"]
