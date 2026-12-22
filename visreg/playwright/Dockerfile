FROM mcr.microsoft.com/playwright:v1.66.1-jammy

WORKDIR /app

COPY package.json ./

RUN npm install

COPY . .
