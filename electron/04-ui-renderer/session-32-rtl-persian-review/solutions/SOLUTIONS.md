# پاسخ‌ها
## آسان
1. `dir="ltr"` — همه‌چیز آینه می‌شود
2. `<link href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css">`
## متوسط
3. `new Intl.DateTimeFormat("fa-IR-u-ca-persian")` برای تاریخ شمسی
4. `const fa = n => n.toLocaleString("fa-IR")` و استفاده در همه‌جا
## سخت
5. `localStorage.getItem("lang")` + `document.documentElement.dir/lang`
6. ApexCharts: `chart: { rtl: true }` در config
