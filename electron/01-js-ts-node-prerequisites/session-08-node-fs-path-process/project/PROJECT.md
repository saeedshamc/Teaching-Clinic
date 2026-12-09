# پروژه جلسه ۸ — File Manager CLI

## صورت مسئله
یک `file-manager.js` بنویسید که:

- `list <dir>` — لیست فایل‌ها با جزئیات (size، modified)
- `read <file>` — خواندن محتوای فایل
- `write <file> <content>` — نوشتن در فایل
- `copy <src> <dest>` — کپی فایل با stream
- `delete <file>` — حذف فایل
- `info <file>` — اطلاعات فایل (size، type، permissions)

از `path` برای مدیریت مسیرها و `fs` برای عملیات استفاده کنید.

## معیارهای ارزیابی
- [ ] path.join برای مسیرها
- [ ] fs operations
- [ ] stream برای copy
- [ ] error handling
- [ ] خروجی درست
