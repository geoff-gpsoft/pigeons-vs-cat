FROM node:20-alpine
WORKDIR /app/server
COPY server/package.json ./
RUN npm install --omit=dev --no-audit --no-fund
WORKDIR /app
COPY . .
EXPOSE 9000
CMD ["node", "server/index.js"]
