FROM node:20-alpine

WORKDIR /app

COPY package*.json .

RUN npm i


COPY . .




CMD sh -c "npm run migration:run && npm run start:prod"