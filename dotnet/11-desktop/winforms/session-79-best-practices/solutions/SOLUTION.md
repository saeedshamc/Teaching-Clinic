# پاسخ تمرین‌های جلسه ۷۹

1. `async void` فقط برای event handlers — Task را نمی‌توان await کرد در غیر این صورت
2. Bulk UI updates را batch می‌کند — flicker و performance بهتر
3. Flicker-free painting — double buffer برای smooth rendering
4. `async void Btn_Click` + try/catch + disable button
5. `using` برای streams، `Dispose` override برای custom controls
6. Full form با async load، logging، error handling، progress
