# جلسه ۲۹ — Tailwind CSS در Electron

## اهداف یادگیری
- Tailwind CSS چیست (utility-first)
- استفاده با CDN (بدون build) در renderer
- استفاده با Vite + PostCSS (production)
-Dark mode با Tailwind
- Custom config و RTL
- بهینه‌سازی bundle

## پیش‌نیازها
- جلسه ۲۸: Vue در Electron
- آشنایی با CSS

## مدت زمان پیشنهادی
۵۰ دقیقه

## دو روش استفاده

### ۱. CDN (سریع — برای یادگیری وprototype)

```html
<script src="https://cdn.tailwindcss.com"></script>
```

### ۲. Vite + PostCSS (production)

```bash
npm i -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

```js
// tailwind.config.js
export default {
  content: ["./src/**/*.{html,js,vue,jsx,tsx}"],
  darkMode: "class",
  theme: { extend: {} },
  plugins: [],
};
```

```css
/* src/style.css */
@tailwind base;
@tailwind components;
@tailwind utilities;
```

## Utility Classes

```html
<div class="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-lg shadow">
  <h1 class="text-xl font-bold text-gray-900 dark:text-white">Title</h1>
  <button class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Click</button>
</div>
```

## Dark Mode

```html
<html class="dark"> <!-- یا با JS toggle -->
<div class="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
```

## کد جلسه
`src/` — اپ با Tailwind CDN (بدون build step)

```bash
cd src && npm install && npm start
```

## خطاهای رایج
- CDN در production → performance و offline issue
- `content` path اشتباه در tailwind.config → classها generate نمی‌شوند
- dark mode بدون `darkMode: "class"` در config کار نمی‌کند

## جمع‌بندی
- Tailwind = utility classes به‌جای CSS سفارشی
- CDN برای یادگیری، PostCSS برای production
- dark mode با class strategy
- جلسه بعد: Dark Mode و Theme system
