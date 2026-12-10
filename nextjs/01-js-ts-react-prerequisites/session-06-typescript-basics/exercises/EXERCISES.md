# تمرین‌ها — جلسه ۶

## آسان
۱. یک interface برای `Product` با فیلدهای id, name, price, inStock بنویسید.
۲. تایپ union برای `Size = "S" | "M" | "L" | "XL"` تعریف کنید.

## متوسط
۳. `ApiResponse<T>` generic را برای Product استفاده کنید.
۴. یک function بنویسید که `Promise<Product[]>` برگرداند.

## سخت
۵. `Partial<T>` و `Pick<T, K>` را در یک مثال واقعی استفاده کنید.
۶. یک discriminated union برای result type (`{ ok: true, data } | { ok: false, error }`) بسازید.
