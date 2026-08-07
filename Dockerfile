# ==========================================
# Etapa 1: CONSTRUCCIÓN (Build Stage)
# ==========================================
FROM node:20-alpine AS builder

# Instalar pnpm globalmente
RUN npm install -g pnpm

WORKDIR /app

# 1. Copiar lockfile y package.json
COPY package.json pnpm-lock.yaml* ./

# 2. Instalar dependencias con pnpm
RUN pnpm install --frozen-lockfile

# 3. Copiar todo el código fuente
COPY . .

# 4. Construir ambos microservicios
RUN pnpm run build main-server
RUN pnpm run build mqtt-bridge

# ==========================================
# Etapa 2: PRODUCCIÓN (Production Stage)
# ==========================================
FROM node:20-alpine AS production

# Instalar pnpm globalmente
RUN npm install -g pnpm

# Establecer entorno a producción
ENV NODE_ENV=production

WORKDIR /app

# 1. Copiar package.json y lockfile
COPY package.json pnpm-lock.yaml* ./

# 2. Instalar ÚNICAMENTE las dependencias de producción (más ligero)
RUN pnpm install --prod --frozen-lockfile

# 3. Copiar los archivos construidos desde la etapa anterior
COPY --from=builder /app/dist ./dist

# 4. Google Cloud Run inyecta automáticamente la variable de entorno $PORT (usualmente 8080)
EXPOSE 8080

# 5. Comando de inicio
CMD ["node", "dist/apps/main-server/main.js"]
