# تمرین‌ها — جلسهٔ ۱۶۴

## آسان
1. `SASTScanner` را برای `pickle.loads` و `yaml.load` (بدون SafeLoader) هم اضافه کنید.
2. `DASTScanner` را برای `check_information_disclosure` (error messages با stack traces) هم پیاده کنید.

## متوسط
3. `SecurityTestOrchestrator` برای run all scanners و generate unified report اضافه کنید.
4. `BugBountyTemplate` برای platform-specific reports (HackerOne, Bugcrowd) بنویسید.

## سخت
5. `FuzzingHarness` برای simple fuzz testing (random inputs → detect crashes) پیاده کنید.
6. `Security.txtGenerator` برای generate `/.well-known/security.txt` طبق RFC 9116 بنویسید.
