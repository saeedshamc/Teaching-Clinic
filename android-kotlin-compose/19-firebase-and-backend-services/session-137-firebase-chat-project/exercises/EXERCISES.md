# تمرین‌های جلسه ۱۳۷ — پروژه چت Firebase

## آسان

1. **deps**: `firebase-auth` و `firebase-firestore` را اضافه کنید.
2. **auth**: `signInAnonymously` برای ورود خودکار.

## متوسط

3. **send**: `db.collection("messages").add(...)` برای ارسال پیام.
4. **listen**: `addSnapshotListener` با `orderBy("timestamp")`.

## سخت

5. **rules**: security rules برای محدود کردن دسترسی پیام‌ها.
6. **rooms**: چت‌روم‌ها را با `collectionGroup` یا subcollection پیاده کنید.
