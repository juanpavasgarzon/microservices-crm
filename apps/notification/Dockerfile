# ─── Base ────────────────────────────────────────────────────────────────────
FROM node:22-alpine AS base
RUN corepack enable && corepack prepare pnpm@11.5.1 --activate
ENV CI=true
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./
RUN pnpm install --frozen-lockfile

# ─── Develop ─────────────────────────────────────────────────────────────────
FROM base AS develop
COPY . .
CMD ["pnpm", "nest", "start", "notification", "--watch"]

# ─── Build ───────────────────────────────────────────────────────────────────
FROM base AS build
COPY . .
RUN pnpm nest build notification

# ─── Production ──────────────────────────────────────────────────────────────
FROM node:22-alpine AS production
RUN corepack enable && corepack prepare pnpm@11.5.1 --activate
WORKDIR /app
COPY --from=build /app/dist ./dist
COPY --from=build /app/node_modules ./node_modules
CMD ["node", "dist/apps/notification/apps/notification/src/main.js"]
