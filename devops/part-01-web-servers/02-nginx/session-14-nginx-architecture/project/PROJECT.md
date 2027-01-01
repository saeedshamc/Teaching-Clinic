# پروژهٔ جلسهٔ ۱۴ — Process Monitor

یک script بنویسید که:
- هر ۵ ثانیه `ps` داخل nginx container را چک کند
- تعداد worker، RSS هر worker، uptime را گزارش دهد
- reload را شبیه‌سازی کند و worker generation را track کند

خروجی: `monitor.sh` که به‌صورت loop کار کند.

## راه‌حل

`docker compose exec web ps aux` را در loop بگذارید و worker count + memory را parse کنید.
