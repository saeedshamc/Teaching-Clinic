# پروژه جلسه ۹ — Log Processor

## صورت مسئله
یک `log-processor.js` بنویسید که:

- یک فایل log با فرمت `timestamp LEVEL message` بخواند
- با streams خط به خط پردازش کند
- خطاها (ERROR، WARN) را جدا کند
- آمار (تعداد هر level) را گزارش کند
- خروجی را به JSON تبدیل کند

## معیارهای ارزیابی
- [ ] readline برای خط به خط
- [ ] stream برای فایل بزرگ
- [ ] parsing با regex
- [ ] error handling
- [ ] JSON output
