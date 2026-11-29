# تمرین‌های جلسه ۱۱۵ — Storage و FCM

## آسان
1. `getDownloadURL` را برای یک فایل موجود بگیرید و در UI نمایش دهید.
2. `listAll` را با pagination (`list` با pageToken) پیاده کنید.

## متوسط
3. `image_picker` را با `ImageSource.camera` هم فعال کنید.
4. FCM token را در Firestore ذخیره کنید تا سرور بتواند notification بفرستد.

## سخت
5. `putData` را برای upload bytes (بدون فایل) پیاده کنید.
6. `onBackgroundMessage` را برای headless notification بنویسید و تست کنید.
7. `firebase_messaging` را با `flutter_local_notifications` ترکیب کنید تا در foreground notification محلی نشان داده شود.
