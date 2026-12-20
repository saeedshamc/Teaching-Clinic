# پروژه: CI/CD کامل

یک `.github/workflows/android.yml` کامل بنویسید که:
- PR: build + test + lint
- main: build + test + lint + bundleRelease + upload artifact
- release با secrets برای keystore
- caching درست

و یک `RELEASING.md` که workflow را توضیح دهد.

## معیار موفقیت
- YAML syntax معتبر (آن را در GitHub یا actionlint چک کنید)
- secrets در workflow hardcode نشده باشد
- README توضیح دهد هر job چه می‌کند
