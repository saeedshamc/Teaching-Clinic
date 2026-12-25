# تمرین‌های جلسهٔ ۲

## آسان
۱. `setup-tools.sh` را داخل ef-lab اجرا کنید و خروجی TOOLS READY را ببینید.
۲. `first-lab.sh` را اجرا کنید.

## متوسط
۳. یک venv بسازید و `pytest` را نصب کنید: `python3 -m venv .venv && source .venv/bin/activate && pip install pytest`.
۴. `npm install -g typescript` را امتحان کنید و `tsc --version` را ببینید.

## سخت
۵. یک `Dockerfile.lab` بنویسید که همهٔ این ابزارها را از قبل داشته باشد.
۶. یک اسکریپت `verify-tools.sh` بنویسید که اگر ابزاری نبود exit code 1 بدهد.
