# تمرین‌های جلسه ۲۹ — Dispatchers

## آسان

1. **launch**: روی Dispatchers.Default و IO دو coroutine بسازید.
2. **withContext**: یک suspend function بنویسید که باContext(IO) استفاده کند.
3. **thread name**: نام thread را در هر dispatcher چاپ کنید.

## متوسط

4. **CPU vs IO**: یک CPU work و یک IO work را موازی اجرا کنید.
5. **scope**: CoroutineScope با dispatcher بسازید.

## سخت

6. **benchmark**: زمان CPU work روی Default vs single thread.
7. **context**: CoroutineContext را با Job ترکیب کنید.
