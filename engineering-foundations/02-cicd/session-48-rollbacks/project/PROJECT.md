# پروژه: Safe Migration Plan

- برای یک تغییر schema واقعی expand-contract بنویسید
- SQL migration files برای هر مرحله بسازید
- rollback path را doc کنید

## معیار موفقیت
- هر مرحله backward compatible
- هیچ DROP مستقیم نیست
- rollback در هر مرحله امن
