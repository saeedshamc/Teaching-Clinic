# پروژه ۲۲ — SaaS چندمستأجری (نسخهٔ پیشرفته)

اپ چندمستأجری با middleware برای تشخیص tenant از subdomain/path، داشبورد per tenant، سوئیچر مستأجر، و لایهٔ دادهٔ جداگانه برای هر tenant.

## اجرا
```bash
npm install
npm run dev
# مستأجرها: /acme و /globex (یا acme.localhost:3000)
```

## ویژگی‌ها
- **Middleware**: تشخیص tenant از hostname/path
- **Tenant context**: داده‌های جدا per tenant
- **Tenant switcher**: جابه‌جایی بین مستأجرها
- **Per-tenant dashboard**: آمار و کاربران هر tenant
- **Settings**: صفحهٔ تنظیمات tenant
