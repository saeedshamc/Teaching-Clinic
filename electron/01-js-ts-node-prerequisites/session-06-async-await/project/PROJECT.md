# پروژه جلسه ۶ — Async Data Fetcher

## صورت مسئله
یک `fetcher.js` بنویسید که:

- `fetchUser(id)` و `fetchPosts(userId)` را به‌صورت async پیاده‌سازی کند (با setTimeout شبیه‌سازی)
- `getUserWithPosts(userId)` که هر دو را موازی fetch کند
- `getMultipleUsers(ids)` که چند کاربر را موازی بگیرد
- Error handling با try/catch
- `delay(ms)` utility

## معیارهای ارزیابی
- [ ] async/await
- [ ] Promise.all برای parallel
- [ ] Error handling
- [ ] delay utility
- [ ] خروجی درست
