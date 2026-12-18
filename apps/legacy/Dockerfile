FROM node:26-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npx gulp build && npm prune --omit=dev

FROM node:26-alpine
WORKDIR /app
ENV NODE_ENV=production UPLOAD_DIR=/app/uploads
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/public ./public
COPY package.json ./
COPY src ./src
COPY views ./views
RUN mkdir -p uploads && chown node:node uploads
USER node
EXPOSE 3005
HEALTHCHECK CMD wget -qO- http://localhost:3005/health || exit 1
CMD ["node", "src/server.js"]
