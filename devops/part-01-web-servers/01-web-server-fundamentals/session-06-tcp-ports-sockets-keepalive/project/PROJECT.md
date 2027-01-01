# پروژهٔ جلسهٔ ۶ — Connection Monitor

یک اسکریپت `monitor.sh` بنویسید که:
- هر ۲ ثانیه `ss -tn state established` را اجرا کند
- تعداد connectionهای فعال به port ۸۰ را چاپ کند
- با `curl` چند request بزند و تغییر count را نشان دهد

## راه‌حل

از netshoot container استفاده کنید — `ss` و `curl` هر دو داخلش هست.
