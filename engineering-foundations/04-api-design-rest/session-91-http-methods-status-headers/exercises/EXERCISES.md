# تمرین‌ها — جلسهٔ ۹۱

## آسان
1. `GET /items` و `GET /items/1` را تست کنید.
2. `POST /items` با invalid data (بدون name) را تست کنید — باید 400 باشد.

## متوسط
3. `PUT` vs `PATCH` را مقایسه کنید — کدام full replace است؟
4. `DELETE` را تست کنید — status code باید 204 باشد.

## سخت
5. `/echo` endpoint را برای بررسی headers و body استفاده کنید.
6. یک endpoint جدید `/items/<id>/price` با PATCH برای price only بسازید.
