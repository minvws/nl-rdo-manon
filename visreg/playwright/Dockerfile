FROM mcr.microsoft.com/playwright:v1.65.2-jammy

WORKDIR /app

COPY package.json ./

RUN npm install

COPY . .
