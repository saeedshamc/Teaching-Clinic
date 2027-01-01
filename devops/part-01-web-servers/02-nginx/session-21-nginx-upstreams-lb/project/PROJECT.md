# پروژهٔ جلسهٔ ۲۱ — Blue/Green Upstream

یک upstream بسازید که:
- `blue` و `green` دو گروه backend داشته باشد
- با `backup`، green فقط وقتی blue down است استفاده شود
- `hash $request_uri consistent` برای distribution

تست کنید: green را stop کنید و ببینید blue همچنان جواب می‌دهد؛ سپس blue را stop کنید و green باید جواب دهد.

## راه‌حل

از `src/lab/nginx.conf` فعلی استفاده کنید — upstream `bk` دقیقاً همین الگو را با `backup` نشان می‌دهد. برای blue/green دو upstream جدا بسازید و location را بین آن‌ها جابه‌جا کنید.
