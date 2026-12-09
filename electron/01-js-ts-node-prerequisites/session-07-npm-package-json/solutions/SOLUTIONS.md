# پاسخ تمرین‌های جلسه ۷

## آسان

### ۱
```bash
npm install lodash
# package.json:
# "dependencies": { "lodash": "^4.17.21" }
```

### ۲
```json
"scripts": {
  "hello": "node -e \"console.log('Hello')\""
}
```

```bash
npm run hello
```

## متوسط

### ۳
`package-lock.json` قبل از حذف نسخه‌های دقیق را دارد. بعد از `npm install` دوباره، ممکن است نسخه‌های جدیدتری resolve شوند اگر range اجازه دهد.

### ۴
```bash
npm outdated
# Package  Current  Wanted  Latest  Location
# lodash   4.17.20  4.17.21 4.17.21  node_modules/lodash
# Wanted = آخرین نسخه در range، Latest = آخرین نسخه در registry
```

## سخت

### ۵
```json
// package.json root
{
  "name": "my-monorepo",
  "private": true,
  "workspaces": ["packages/*"]
}
```

```bash
mkdir -p packages/app packages/shared
# packages/shared/package.json
# packages/app/package.json
npm install
```

### ۶
```bash
npm ci
# تفاوت: npm ci دقیقاً از package-lock.json نصب می‌کند،
# node_modules را پاک می‌کند، و اگر lock با package.json هماهنگ نباشد خطا می‌دهد.
# npm install ممکن است نسخه‌های جدیدتری را resolve کند.
```
