# تمرین‌ها — جلسهٔ ۱۹۹

## آسان

1. یک `SecurityCheck` جدید برای "backup encryption" اضافه کنید.
2. `SecurityScanner.scan_code_patterns` را طوری گسترش دهید که `innerHTML` usage را هم پیدا کند.
3. برای `SecurityReport` یک `export_json()` متد اضافه کنید.

## متوسط

4. یک `PenetrationTestPlan` کلاس بسازید که OWASP Top 10 را پوشش دهد و برای هر آیتم test steps داشته باشد.
5. `SecurityScanner` را طوری گسترش دهید که `nmap` output را parse کند و open ports را گزارش دهد.
6. یک `ComplianceChecker` برای GDPR بسازید که data export/deletion/consent را بررسی کند.

## سخت

7. یک `VulnerabilityPrioritizer` بسازید که findings را بر اساس CVSS score و business impact مرتب کند.
8. یک `SecurityDashboard` بسازید که findings را به صورت category-grouped گزارش دهد.
9. یک `RemediationTracker` بسازید که findings را track کند و SLA برای fix تعیین کند.
