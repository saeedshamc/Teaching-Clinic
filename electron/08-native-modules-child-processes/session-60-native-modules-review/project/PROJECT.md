# پروژه — Process Manager

یک اپ Electron که وضعیت پروسه‌های child خودش را نشان دهد:
- لیست workerها و utilityProcessهای فعال با uptime
- دکمهٔ kill برای هر کدام
- نمودار تعداد پروسه‌ها در زمان
- هشدار وقتی بیش از N پروسهٔ هم‌زمان فعال است

## معیارهای ارزیابی
- [ ] هر سه تکنیک (worker/child/utility) قابل مشاهده‌اند
- [ ] kill تمیز بدون memory leak
- [ ] IPC validation
- [ ] UI با به‌روزرسانی live
