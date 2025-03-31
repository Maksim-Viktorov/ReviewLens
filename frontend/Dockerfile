FROM node:20 AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm install -g npm@11.1.0
RUN npm install -g pnpm
RUN pnpm install
RUN pnpm install "prop-types"
COPY . .
RUN pnpm run build

EXPOSE 5173
CMD ["pnpm", "run", "dev", "--host"]