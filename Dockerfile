FROM node:22-bookworm-slim

WORKDIR /workspace

COPY package.json package-lock.json ./
RUN npm install

COPY . .

EXPOSE 3000
EXPOSE 3210
EXPOSE 3211
EXPOSE 6790

CMD ["sh", "-lc", "npm install && npm run dev"]
