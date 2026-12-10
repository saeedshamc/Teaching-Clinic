# پروژه — Signed Release

یک اپ Electron بسازید و برای هر ۳ پلتفرم signed build بگیرید:
- Windows: `.pfx` certificate یا Azure Trusted Signing
- macOS: Developer ID + entitlements
- Linux: بدون signing (یا GPG)

`.env.example` و `sign.js` را آماده کنید.

## معیارهای ارزیابی
- [ ] signing config برای هر پلتفرم
- [ ] env vars مستند شده
- [ ] sign.js کار می‌کند
- [ ] هیچ certificate در git نیست
