# پروژه: کلینیک چندماژولی

ساختار زیر را برای یک اپ کلینیک پیاده کنید:

```text
app/                    ← MainActivity + navigation بین تب‌ها
core:common/            ← مدل Patient، ابزار تاریخ شمسی
core:network/           ← Retrofit client و DTOها
feature:patients/       ← لیست بیماران (LazyColumn)
feature:appointments/   ← لیست نوبت‌ها
```

## معیار موفقیت
- هر ماژول با convention plugin کانفیگ شده باشد
- `:app` فقط wiring باشد و هیچ منطق UI نداشته باشد
- `./gradlew :app:assembleDebug` موفق؛ incremental build (تغییر در یک feature فقط آن را rebuild کند)
