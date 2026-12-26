# تمرین‌های جلسهٔ ۳۸

## آسان
۱. `pytest src/test_gitlab_lint.py` و `python src/gitlab_lint.py src/.gitlab-ci.yml` را اجرا کنید.

## متوسط
۳. یک job با `rules` برای MR-only اضافه کنید.
۴. artifacts با `reports:junit` اضافه کنید.

## سخت
۵. `needs:` DAG را برای parallel test jobs پیاده کنید.
۶. pipeline را برای monorepo با `rules:changes` گسترش دهید.
