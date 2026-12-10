# پروژه ۲۲ — SaaS چندمستأجری

اپ multi-tenant که هر tenant ساب‌دامین یا path خودش را دارد — middleware برای تشخیص tenant و layout جدا برای هر tenant. نمونهٔ معماری SaaS.

## اجرا
```bash
npm install
npm run dev
# /acme → tenant acme
# /globex → tenant globex
```
