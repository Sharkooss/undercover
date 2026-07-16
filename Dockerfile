# ---------- Étape 1 : build de l'app statique ----------
FROM node:22-alpine AS build
WORKDIR /app

# Dépendances (couche cachée tant que package*.json ne change pas)
COPY package.json package-lock.json* ./
RUN npm ci

# Code source + build de production
COPY . .
RUN npm run build

# ---------- Étape 2 : serveur statique nginx ----------
FROM nginx:1.27-alpine AS runtime

# Config SPA (fallback index.html + endpoint /healthz)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Artefacts de build
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1/healthz || exit 1

# nginx logge déjà sur stdout/stderr dans l'image officielle
CMD ["nginx", "-g", "daemon off;"]
