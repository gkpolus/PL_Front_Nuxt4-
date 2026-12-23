# # Используем официальный образ Node.js
# FROM node:23-slim

# # Устанавливаем рабочую директорию
# WORKDIR /app

# # Копируем файлы зависимостей
# COPY package.json yarn.lock ./

# # Устанавливаем зависимости с помощью Yarn
# RUN yarn

# # Копируем остальные файлы приложения
# COPY . .

# # Собираем Nuxt приложение
# RUN yarn build

# # Указываем порт, который будет использоваться
# EXPOSE 3000

# # Запускаем приложение для теста
# # CMD ["yarn", "dev"]
# # Запускаем приложение в продакшен
# CMD ["node", ".output/server/index.mjs"]

# FROM node:20-slim as builder
# FROM node:20-alpine as builder

# WORKDIR /app
# COPY . .

# RUN apt-get update && apt-get install -y python3 make g++
# RUN corepack enable && yarn install --inline-builds
# RUN yarn build

# FROM node:20-slim
# WORKDIR /app
# COPY --from=builder /app ./
# CMD ["node", ".output/server/index.mjs"]






# FROM node:20-alpine as builder

# WORKDIR /app
# COPY . .

# # Для alpine используем apk add
# RUN apk add --no-cache python3 make g++
# RUN corepack enable && yarn install --inline-builds
# RUN yarn build

# FROM node:20-alpine

# WORKDIR /app
# COPY --from=builder /app ./
# CMD ["node", ".output/server/index.mjs"]





# # Используем официальный образ Node.js
# FROM node:23-slim

# # Устанавливаем рабочую директорию
# WORKDIR /app

# # Копируем файлы зависимостей
# COPY package.json yarn.lock ./

# # Устанавливаем зависимости с помощью Yarn
# RUN yarn

# # Копируем остальные файлы приложения
# COPY . .

# # Собираем Nuxt приложение
# RUN yarn build

# # Указываем порт, который будет использоваться
# EXPOSE 3000

# # Запускаем приложение для теста
# # CMD ["yarn", "dev"]
# # Запускаем приложение в продакшен
# CMD ["node", ".output/server/index.mjs"]

# FROM node:20-slim as builder

# WORKDIR /app
# COPY . .

# # RUN apt-get update && apt-get install -y
# RUN corepack enable && yarn install --inline-builds
# RUN yarn build

# # FROM node:20-slim
# # WORKDIR /app
# COPY --from=builder /app ./
# CMD ["node", ".output/server/index.mjs"]

# Используем официальный образ Node.js
FROM node:22-slim

# Устанавливаем рабочую директорию
WORKDIR /app

# Копируем файлы зависимостей
COPY package.json yarn.lock ./

# Устанавливаем зависимости с помощью Yarn
RUN yarn

# Копируем остальные файлы приложения
COPY . .

# RUN corepack enable && yarn install --inline-builds

# Собираем Nuxt приложение
RUN yarn build

# Указываем порт, который будет использоваться
EXPOSE 3000

# Запускаем приложение для теста
# CMD ["yarn", "dev"]
# Запускаем приложение в продакшен
CMD ["node", ".output/server/index.mjs"]