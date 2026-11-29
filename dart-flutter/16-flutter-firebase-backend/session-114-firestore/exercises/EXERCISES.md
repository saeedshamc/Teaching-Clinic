# تمرین‌های جلسه ۱۱۴ — Firestore

## آسان
1. `update` را برای ویرایش عنوان یادداشت اضافه کنید.
2. `orderBy('createdAt')` را برعکس کنید و دکمهٔ sort اضافه کنید.

## متوسط
3. Subcollection `comments` زیر هر note بسازید و در UI نشان دهید.
4. `runTransaction` را برای increment یک counter بنویسید.

## سخت
5. Security rules بنویسید که هر کاربر فقط notes خودش را ببیند.
6. `FieldValue.increment` و `FieldValue.arrayUnion` را برای tags استفاده کنید.
