# تمرین‌های جلسهٔ ۳۳

## آسان
۱. `python src/validate_workflow.py src/ci.yml` را اجرا کنید.
۲. `pytest src/test_validate.py` را اجرا کنید.

## متوسط
۳. یک workflow با `schedule` و `workflow_dispatch` بنویسید و validate کنید.
۴. یک workflow عمداً خراب (بدون runs-on) بنویسید و خطا را ببینید.

## سخت
۵. validator را طوری کنید که `uses: actions/*@v*` pin را چک کند.
۶. workflow را برای Python project (setup-python) تغییر دهید.
