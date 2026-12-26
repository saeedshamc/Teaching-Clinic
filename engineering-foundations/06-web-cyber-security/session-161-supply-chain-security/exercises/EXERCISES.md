# تمرین‌ها — جلسهٔ ۱۶۱

## آسان
1. `TyposquatDetector` را برای homoglyph attack (مثل `rn` vs `m`) هم اضافه کنید.
2. `DependencyAuditor` را برای `pip-audit` JSON output parser هم پشتیبانی کنید.

## متوسط
3. `SBOMDiff` برای مقایسهٔ دو SBOM و یافتن added/removed/changed packages بنویسید.
4. `DependencyConfusionDetector` برای یافتن internal package names در public registry پیاده کنید.

## سخت
5. `MaliciousPackageDetector` برای analyze package behavior (postinstall scripts, network calls) بنویسید.
6. `VEXGenerator` برای Vulnerability Exploitability eXchange (VEX) reports پیاده کنید.
