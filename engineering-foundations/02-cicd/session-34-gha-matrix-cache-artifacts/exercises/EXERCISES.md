# تمرین‌های جلسهٔ ۳۴

## آسان
۱. `python src/validate_workflow.py src/ci-matrix.yml` را اجرا کنید.
۲. matrix را به ۳ node version × ۲ os گسترش دهید.

## متوسط
۳. یک job دوم «package» اضافه کنید که artifact job اول را download کند.
۴. cache را برای pip (python project) هم اضافه کنید.

## سخت
۵. shard کردن: matrix با `shard: [1/4, 2/4, 3/4, 4/4]` و `--shard` flag در test بنویسید.
6. cache key را طوری کنید که branch-specific باشد.
