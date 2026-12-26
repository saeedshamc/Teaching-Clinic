# تمرین‌ها — جلسهٔ ۱۱۶

## آسان
1. `update_patient` را برای `$unset` و `$inc` operators هم پشتیبانی کنید.
2. `list_patients` را برای sorting (`sort` param) هم extend کنید.

## متوسط
3. `find_patients` با complex query بنویسید — `{"age": {"$gte": 18, "$lte": 65}}`.
4. `add_appointment` را برای `$pull` (remove appointment) هم اضافه کنید.

## سخت
5. Reference pattern پیاده کنید — appointments در collection جدا با patient_id.
6. `bulk_write` برای batch operations پیاده کنید.
