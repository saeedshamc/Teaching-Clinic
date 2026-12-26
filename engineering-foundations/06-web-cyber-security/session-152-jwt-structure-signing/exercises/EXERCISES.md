# تمرین‌ها — جلسهٔ ۱۵۲

## آسان
1. `JWTCodec` را برای RS256 (RSA signing) هم پیاده کنید.
2. `JWTValidator` را برای `check_issuer` و `check_audience` هم جدا کنید.

## متوسط
3. `JWKSManager` برای JSON Web Key Set rotation بنویسید.
4. `TokenIntrospection` برای OAuth token introspection اضافه کنید.

## سخت
5. `AlgorithmConfusionPreventer` برای detect + block alg confusion attacks بنویسید.
6. `JWTFuzzer` برای fuzz JWT parser با malformed tokens بنویسید.
