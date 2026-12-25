# تمرین‌های جلسهٔ ۳۶

## آسان
۱. هر سه yaml را با validator بخوانید (caller و action.yml exception دارند — چرا؟).
۲. reusable-ci.yml را با input جدید `python-version` گسترش دهید.

## متوسط
۳. یک composite action «setup-python-app» بسازید.
۴. caller را طوری کنید که secrets: inherit استفاده کند.

## سخت
۵. reusable workflow را در repo جدا (org-level) simulate کنید.
۶. DRY refactor: یک repo با ۳ workflow تکراری → یک reusable.
