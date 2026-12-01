FROM node:22-alpine AS build
WORKDIR /app
ENV CI=true

RUN corepack enable
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm run build

FROM nginx:alpine
RUN apk add --no-cache openssl
COPY --from=build /app/out /usr/share/nginx/html
COPY nginx.conf /etc/nginx/templates/default.conf.template
EXPOSE 80 443