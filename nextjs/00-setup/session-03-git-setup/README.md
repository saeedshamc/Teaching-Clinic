# جلسه ۳ — Git، VS Code و تنظیمات محیط توسعه

## اهداف یادگیری
- ریپازیتوری Git بسازید و push کنید.
- `.gitignore` مناسب Next.js بنویسید.
- VS Code را با افزونه‌های لازم تنظیم کنید.
- `.env` و secrets را درست مدیریت کنید.

## پیش‌نیازها
- Git نصب‌شده
- جلسه ۲ (پروژهٔ Next.js)

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### Git برای پروژهٔ Next.js
```bash
git init
git add .
git commit -m "chore: initial create-next-app"
git branch -M main
git remote add origin git@github.com:user/repo.git
git push -u origin main
```

### .gitignore پروژهٔ Next.js
فایل `.gitignore` که create-next-app می‌سازد معمولاً این‌ها را دارد:
```
node_modules/
.next/
out/
.env*.local
.vercel
*.tsbuildinfo
next-env.d.ts
```
- `node_modules/` — وابستگی‌ها، با `npm install` بازتولید می‌شود
- `.next/` — خروجی build
- `.env*.local` — secrets! هرگز کامیت نشود
- `.env.example` — کامیت می‌شود، فقط نام متغیرها بدون مقدار

### Environment Variables
```bash
# .env.local (کامیت نمی‌شود)
DATABASE_URL=postgresql://...
API_SECRET=...

# .env.example (کامیت می‌شود)
DATABASE_URL=
API_SECRET=
```
در کد: `process.env.DATABASE_URL` — فقط در Server Components/Actions در دسترس است (به‌جز `NEXT_PUBLIC_`).

### VS Code — افزونه‌های پیشنهادی
- **ESLint** — lint کردن
- **Prettier** — فرمت خودکار
- **Tailwind CSS IntelliSense** — تکمیل کلاس‌ها (فاز ۴)
- **Prisma** — اگر از Prisma استفاده کنید (فاز ۵)
- **Error Lens** — نمایش خطاها inline

### settings.json پیشنهادی
```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vs-code",
  "typescript.tsdk": "node_modules/typescript/lib"
}
```

## خطاهای رایج
1. کامیت کردن `.env.local` — secret لو می‌رود؛ اگر اتفاق افتاد، secret را rotate کنید.
2. فراموش `.next/` در gitignore — repo را باد می‌کند.
3. `npm install` به‌جای `npm ci` در CI — نسخه‌های متفاوت.

## کد جلسه
`src/` — `.gitignore` کامل، `.env.example`، و نمونهٔ `next.config.ts`.

## جمع‌بندی
محیط آماده است: Git، VS Code، env management. فاز ۱ با مبانی JS/TS/React کامل می‌شود.
