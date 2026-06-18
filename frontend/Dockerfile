# ---------- Etapa 1: build del frontend con Node ----------
FROM node:20-alpine AS build

WORKDIR /app

# Copiamos primero los manifiestos para aprovechar la cache de Docker
COPY package*.json ./
RUN npm install

# Copiamos el resto del codigo y generamos el build de produccion (carpeta dist/)
COPY . .
RUN npm run build


# ---------- Etapa 2: servir los estaticos con Nginx ----------
FROM nginx:alpine

# Config personalizada: SPA fallback + proxy /api -> backend
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copiamos el build generado en la etapa anterior
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
