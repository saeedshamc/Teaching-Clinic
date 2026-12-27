# پروژهٔ جلسهٔ ۱۹۹ — Security Review برای Capstone

## شرح

یک security review کامل برای سیستم capstone انجام دهید:

### الزامات
1. Security checklist با حداقل ۳۰ check در ۸+ دسته
2. Automated scanners برای headers، dependencies، code patterns
3. Security report با score و grade
4. Findings با CWE/OWASP mapping
5. تست برای همهٔ scanners و report generation

### خروجی
- `src/security_review.py` — پیاده‌سازی کامل
- `src/test_security_review.py` — حداقل ۱۰ تست
- `SECURITY-REPORT.md` — گزارش نهایی با findings و recommendations

## راهنمایی

- از `security_review.py` به عنوان base استفاده کنید
- severity ها را realistic تنظیم کنید
- score calculation را با penalty system انجام دهید
- همهٔ findings باید recommendation داشته باشند
