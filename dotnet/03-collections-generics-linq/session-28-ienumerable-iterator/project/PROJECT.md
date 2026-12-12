# پروژهٔ جلسه ۲۸ — پردازش لاگ تنبل

- `LogEntry` کلاس: Timestamp, Level, Message
- `LogReader.ReadLines(path)` — فایل لاگ را خط به خط بخواند
- `ParseLog(line)` — هر خط را به LogEntry تبدیل کند
- `ErrorsOnly()` — فقط Errorها را بدهد (iterator)
- روی فایل نمونه با چند خط تست کنید
