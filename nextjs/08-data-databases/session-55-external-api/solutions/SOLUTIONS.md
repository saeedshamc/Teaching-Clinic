# پاسخ تمرین‌ها — جلسه ۵۵

## آسان
۱. token در server می‌ماند — از client مخفی است.
۲. CORS دور زده می‌شود، token secure، cache کنترل می‌شود.

## متوسط
۳. `fetch(url, {method:"POST", body: JSON.stringify(data)})`.
۴. `try/catch` + fallback UI یا `notFound()`.

## سخت
۵. `for` loop با `setTimeout` exponential.
۶. Route Handler به‌عنوان webhook endpoint.
