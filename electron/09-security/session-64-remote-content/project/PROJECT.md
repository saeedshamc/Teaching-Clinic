# پروژه — Browser App

یک mini-browser بسازید که:
- URL bar داشته باشد
- فقط https:// اجازه دهد
- هر سایت در window جداگانه با session partition جدا باز شود
- bookmark bar داشته باشد
- هیچ دسترسی به Node/preload در remote windows

## معیارهای ارزیابی
- [ ] remote windows بدون preload
- [ ] session partition per domain
- [ ] navigation guards
- [ ] popup → system browser
