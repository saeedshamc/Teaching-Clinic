# تمرین‌های جلسه ۹۱ — method_missing

## آسان
1. کلاسی بسازید که هر متد `*_test` را بگیرد و `"test passed"` برگرداند.
2. `respond_to_missing?` را طوری بنویسید که فقط نام‌های `valid_*` را true کند.

## متوسط
3. یک `Decorator` بسازید که هر متد را لاگ کند و به target delegate کند.
4. یک `Router` بسازید که `GET_users`, `POST_users` الگو را به HTTP call تبدیل کند.

## سخت
5. `method_missing` را با `BasicObject` ترکیب کنید برای ساخت lightweight proxy.
6. یک `Mock` object بسازید که expectationها را با method_missing ردیابی کند.
