# پروژه: Production CI

یک `.github/workflows/ci.yml` کامل بنویسید که:
- PR: restore + build + test + format check
- main: همهٔ موارد + publish + artifact
- tag `v*`: release + GitHub Release
- secrets برای deploy step
- caching درست

## معیار موفقیت
- YAML معتبر
- README با توضیح هر job
- secrets hardcode نشده
