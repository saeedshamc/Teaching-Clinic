# پروژه — Memory Watchdog

یک watchdog بسازید که:
- هر ۳۰ ثانیه memory snapshot بگیرد
- اگر رشد غیرعادی تشخیص دهد، warning دهد
- heap snapshot را قبل/بعد از suspect action بگیرد
- گزارش HTML تولید کند
- alert به کاربر در UI نشان دهد

## معیارهای ارزیابی
- [ ] periodic monitoring
- [ ] leak detection heuristic
- [ ] HTML report
- [ ] user-facing alerts
