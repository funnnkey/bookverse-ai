FROM node:22-alpine AS builder

WORKDIR /app
RUN corepack enable
RUN corepack prepare pnpm@10 --activate

COPY apps/web/package.json ./apps/web/
COPY package.json .

RUN pnpm install --frozen-lockfile

FROM node:22-alpine AS runtime

WORKDIR /app
RUN corepack enable
RUN corepack prepare pnpm@10 --activate

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/apps/web/node_modules ./apps/web/node_modules

COPY apps/web/ ./apps/web/
COPY package.json .

WORKDIR /app/apps/web
EXPOSE 3000
CMD ["pnpm", "dev"]