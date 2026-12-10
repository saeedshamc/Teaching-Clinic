# پاسخ‌ها

## آسان
1. `cd src && npm start` → English/Persian buttons کار می‌کنند
2. ```json
   "actions": {
     "save": "ذخیره",
     "cancel": "لغو",
     "delete": "حذف",
     "new": "جدید",
     "open": "باز کردن",
     "close": "بستن",
     "settings": "تنظیمات",
     "help": "راهنما"
   }
   ```

## متوسط
3. ```js
   const num = new Intl.NumberFormat("fa-IR").format(1234567);
   // "۱٬۲۳۴٬۵۶۷"
   ```
4. `buildMenu()` را بعد از `setLanguage` صدا بزنید (الان انجام می‌شود)

## سخت
5. `ar.json` با translations عربی + `dir="rtl"`
6. ```js
   function pluralize(lang, count, forms) {
     // ar: zero, one, two, few, many, other
     // en: one, other
     // fa: one, other (simplified)
   }
   ```
