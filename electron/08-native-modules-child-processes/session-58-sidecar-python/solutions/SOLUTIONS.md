# پاسخ‌ها

## آسان
1. در `process_record` خروجی: `"sqrt": v ** 0.5` (برای v>=0)
2. ```python
   if rec.get("op") == "invert":
       v = -v
   ```

## متوسط
3. در Python: `print(json.dumps({"id": rec.get("id"), ...}))` و در JS ارسال `{id, ...record}` و نگاشت pending بر اساس id.
4. یک پیام `{ "op": "stats", "values": [...] }` اضافه کنید که `sum`, `mean`, `stdev` برگرداند.

## سخت
5. `pyinstaller --onefile processor.py` → `dist/processor` را در `extraResources` قرار دهید و مسیرش را با `process.resourcesPath` پیدا کنید.
6. `Map` با key=`JSON.stringify(rec)` در main.js.
