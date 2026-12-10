# پروژه ۰۵ — چت real-time (نسخهٔ پیشرفته)

اپ چت با کانال‌های مختلف، انتخاب نام کاربری، تایم‌استمپ، حذف پیام و polling برای real-time updates.

## اجرا
```bash
npm install
npm run dev
```

## ویژگی‌ها
- **کانال‌ها**: عمومی، announced، random
- **Username**: انتخاب نام (localStorage)
- **Polling**: هر ۳ ثانیه پیام‌های جدید
- **حذف پیام**: فقط پیام‌های خود کاربر
- **Server Actions**: ارسال با Zod validation
