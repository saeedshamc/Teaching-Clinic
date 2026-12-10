# جلسه ۸۵ — Docker و Standalone Output

## اهداف یادگیری
- Next.js را با standalone output برای Docker آماده کنید.
- Dockerfile چندمرحله‌ای بنویسید.
- image را build و run کنید.

## پیش‌نیازها
- جلسه ۸۴

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### next.config.ts
```ts
const nextConfig: NextConfig = {
  output: "standalone", // یا "export" برای static
};
```

### Dockerfile
```dockerfile
FROM node:20-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
EXPOSE 3000
CMD ["node", "server.js"]
```

### build و run
```bash
docker build -t my-next-app .
docker run -p 3000:3000 my-next-app
```

## کد جلسه
`src/` — Dockerfile + config.

## جمع‌بندی
Docker = portable deployment. جلسهٔ بعد VPS + Nginx.
