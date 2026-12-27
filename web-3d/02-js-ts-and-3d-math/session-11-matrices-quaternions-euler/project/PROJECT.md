# پروژهٔ جلسهٔ ۱۱ — Smooth Rotator

یک `SmoothRotator` بسازید که:
1. یک quaternion فعلی و target دارد
2. هر frame با `slerp` به سمت target می‌رود با speed مشخص
3. وقتی به target رسید (dot > 0.999) متوقف می‌شود

## اجرا

```bash
cd web-3d/02-js-ts-and-3d-math/session-11-matrices-quaternions-euler
npx vitest run src/quaternion.test.ts
```
