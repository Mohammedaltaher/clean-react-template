# Multi-stage build for Vite React app

# 1) Build stage
FROM node:24-alpine AS builder
WORKDIR /app

# Install dependencies first (better layer cache)
COPY package.json package-lock.json* .npmrc* ./
RUN npm ci --no-audit --no-fund

# Copy the rest and build
COPY . .
ARG VITE_API_BASE_URL
RUN npm run build

# 2) Runtime stage with Nginx
FROM nginx:1.30-alpine

# Copy custom nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy build output
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

# Healthcheck: verify index is served
HEALTHCHECK --interval=30s --timeout=5s --retries=3 CMD wget -qO- http://127.0.0.1/ > /dev/null || exit 1

CMD ["nginx", "-g", "daemon off;"]
