# پروژهٔ جلسه ۳۶ — سیستم بکاپ فایل

- `BackupService`: دایرکتوری source را اسکن کند
- هر فایل را با `GZipStream` فشرده و در backup ذخیره کند
- `RestoreService`: فایل فشرده را decompress و برگرداند
- manifest.json با لیست فایل‌ها و checksum
- تست: چند فایل بسازید، backup بگیرید، حذف کنید، restore کنید
