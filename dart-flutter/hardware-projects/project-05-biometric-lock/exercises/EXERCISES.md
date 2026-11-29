# تمرین‌های پروژه ۵ — Biometric Lock

## آسان
1. لیست biometrics موجود (fingerprint/face/iris) را با `getAvailableBiometrics()` نمایش دهید.
2. دکمهٔ fallback به PIN اضافه کنید.

## متوسط
3. Lock را بعد از X ثانیه inactivity فعال کنید (با `Timer`).
4. لاگین موفق را با `shared_preferences` ذخیره و session را persist کنید.

## سخت
5. Multi-factor: biometric + PIN.
6. روی به قفل موقت (cooldown) اضافه کنید.
