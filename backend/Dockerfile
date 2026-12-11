# Stage 1: Build
FROM node:20-alpine AS builder

WORKDIR /app

RUN apk add --no-cache openssl

# Copy package files, Prisma schema and config
COPY package*.json ./
COPY prisma ./prisma/
COPY prisma7.config.ts ./

# Install all dependencies (including devDependencies)
RUN npm ci

# Copy the rest of the source code
COPY . .

# Generate Prisma Client (dummy URL, generate does not connect to the DB)
RUN DATABASE_URL="postgresql://mayank:mayank@localhost:5432/docker2" npx prisma generate

# Compile TypeScript to dist/
RUN npm run build


# Stage 2: Run
FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

RUN apk add --no-cache openssl

# Install only production dependencies
COPY package*.json ./
RUN npm ci --omit=dev

# Copy compiled code, Prisma schema and config from the builder stage
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/prisma7.config.ts ./

# Only needed if your schema.prisma generator output is outside dist, e.g. "../src/generated/prisma"
# COPY --from=builder /app/src/generated ./src/generated

EXPOSE 3000

CMD ["npm", "start"]