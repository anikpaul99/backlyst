# Build Stage
FROM node:24-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm i -g bun@latest
RUN bun i

COPY . .
RUN npm run build

# Production Stage
FROM node:24-alpine

WORKDIR /app
RUN npm install -g serve

# Copy built assets from builder stage
COPY --from=builder /app/dist ./dist

EXPOSE 3043

CMD ["serve", "-s", "dist", "-l", "3043"]
