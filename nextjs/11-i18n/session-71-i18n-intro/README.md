# جلسه ۷۱ — چندزبانه‌سازی (i18n) مقدمه

## اهداف یادگیری
- i18n چیست و چرا لازم است.
- dictionary-based translation را بفهمید.
- locale routing را طراحی کنید.

## پیش‌نیازها
- جلسه ۷۰

## مدت زمان پیشنهادی
۴۵ دقیقه

## توضیح تئوری

### i18n چیست؟
ساخت اپلیکیشن برای چند زبان — ترجمه متن، فرمت تاریخ/عدد، RTL.

### روش‌ها
| روش | مزیت | عیب |
|---|---|---|
| dictionary | ساده | boilerplate |
| next-intl | کامل | dependency |
| route-based | SEO-friendly | پیچیده‌تر |

### dictionary ساده
```ts
// messages/en.json
{ "home": { "title": "Home", "welcome": "Welcome" } }
// messages/fa.json
{ "home": { "title": "خانه", "welcome": "خوش آمدید" } }
```

### locale در URL
`/en/about` و `/fa/about` — یا `[locale]` segment.

## کد جلسه
`src/` — ساختار i18n.

## جمع‌بندی
i18n = ترجمه + routing. جلسهٔ بعد next-intl.
