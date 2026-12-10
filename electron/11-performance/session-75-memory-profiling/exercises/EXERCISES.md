# تمرین‌های جلسه ۷۵

## آسان
1. `performance.memory` را در renderer به‌صورت real-time chart نمایش دهید.
2. `app.getAppMetrics()` را برای GPU process هم چک کنید.

## متوسط
3. یک heap snapshot comparison بنویسید که قبل/بعد از یک action را diff کند.
4. `webContents.getProcessId()` را برای per-window memory استفاده کنید.

## سخت
5. یک memory leak detector بنویسید که اگر heapUsed در ۵ دقیقه >۲۰٪ رشد کند alert دهد.
6. `worker_threads` memory usage را جداگانه track کنید.
