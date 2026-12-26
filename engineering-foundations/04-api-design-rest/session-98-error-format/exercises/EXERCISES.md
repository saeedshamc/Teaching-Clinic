# تمرین‌ها — جلسهٔ ۹۸

## آسان
1. `ProblemDetail` را برای ۵ different errors تست کنید.
2. `handle_error` را برای custom APIError subclass تست کنید.

## متوسط
3. `errors` extension را برای nested validation errors extend کنید — `[{"field":"address.city"}]`.
4. `instance` URI را با request path populate کنید.

## سخت
5. `ProblemDetail` را با `Content-Language` negotiation extend کنید — فارسی/انگلیسی detail.
6. یک problem type registry بسازید — `/problems/validation` → documentation URL.
