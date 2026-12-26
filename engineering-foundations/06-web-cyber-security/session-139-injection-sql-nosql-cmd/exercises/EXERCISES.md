# تمرین‌ها — جلسهٔ ۱۳۹

## آسان
1. `detect_sql_injection_patterns` را برای ORM queries هم گسترش دهید (`.raw()`, `.extra()`).
2. `sanitize_input` را برای HTML escaping هم اضافه کنید.

## متوسط
3. `QueryBuilder` بسازید که فقط parameterized queries تولید کند.
4. `WAFRules` برای common injection patterns بنویسید.

## سخت
5. `InjectionFuzzer` برای test endpoint با payload های مختلف بنویسید.
6. `SecureShell` wrapper برای subprocess که shell injection را prevent کند.
