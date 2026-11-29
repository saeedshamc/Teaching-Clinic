# پروژه جلسه ۱۱۵ — Media Uploader + Push

## صورت پروژه
یک اپ media بسازید که:
1. Firebase Storage برای آپلود عکس (از camera یا gallery)
2. Progress bar برای upload
3. لیست فایل‌های آپلودشده با دانلود URL
4. FCM token را بگیرید و نمایش دهید
5. `onMessage` برای foreground notification
6. دکمهٔ delete برای فایل‌ها

## پکیج‌های مورد نیاز
```yaml
dependencies:
  firebase_storage: ^12.x
  firebase_messaging: ^15.x
  image_picker: ^1.x
```

## نکات
- `putFile` برای File، `putData` برای bytes
- `snapshotEvents` برای progress
- `getDownloadURL` بعد از upload
- FCM token را یک بار بگیرید و ذخیره کنید
