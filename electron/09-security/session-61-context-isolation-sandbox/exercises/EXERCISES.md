# تمرین‌های جلسه ۶۱

## آسان
1. یک API جدید `getVersion` به preload و main اضافه کنید.
2. یک تست بنویسید که چک کند `require` در renderer undefined است.

## متوسط
3. sandbox را موقتاً false کنید و preload را با `fs` گسترش دهید — سپس دوباره sandbox را فعال کنید و مشکل را حل کنید (انتقال منطق به main).
4. یک `ipcRenderer.on` listener را طوری expose کنید که فقط eventهای مشخص را عبور دهد.

## سخت
5. یک ابزار audit بنویسید که همهٔ `exposeInMainWorld`ها را اسکن و سطح دسترسی هر کدام را گزارش کند.
6. الگوی "capability-based" را پیاده کنید: به‌جای expose توابع، یک token capability بدهید که renderer با آن IPC call می‌زند و main سطح دسترسی را چک می‌کند.
