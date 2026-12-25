# پروژه: Deploy Pipeline دستی

- یک اپ Node کوچک بسازید
- `deploy-app.sh` را برای deploy آن استفاده کنید
- ساختار `releases/<version>` + `current` symlink را پیاده کنید
- health check و rollback دستی را تست کنید
- همه را در `project/solution/` مستند کنید

## معیار موفقیت
- deploy دوبار پشت سر هم بدون خطا
- symlink `current` به release درست اشاره کند
- rollback به نسخهٔ قبلی کار کند
