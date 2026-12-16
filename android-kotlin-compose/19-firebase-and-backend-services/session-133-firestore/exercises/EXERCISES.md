# تمرین‌های جلسه ۱۳۳ — Firestore

## آسان

1. **deps**: `firebase-firestore` را از BoM اضافه کنید.
2. **write**: `db.collection("patients").add(...)` برای نوشتن document.

## متوسط

3. **read**: `addSnapshotListener` برای real-time updates استفاده کنید.
4. **query**: `whereEqualTo` برای فیلتر documentها.

## سخت

5. **update**: `document(id).update(...)` برای به‌روزرسانی استفاده کنید.
6. **delete**: `document(id).delete()` برای حذف استفاده کنید.
