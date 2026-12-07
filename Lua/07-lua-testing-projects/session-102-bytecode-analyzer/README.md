# جلسه ۱۰۴ — پروژه ۹: Bytecode Analyzer

## اهداف یادگیری
- Lua bytecode internals
- luac output analysis
- function prototypes
- instruction decoding
- performance insights

## پیش‌نیازها
- جلسه‌های ۱ تا ۱۰۳
- آشنایی با luac

## صورت مسئله

یک bytecode analyzer بسازید که:
- فایل .luac را بخواند
- ساختار function prototypes را decode کند
- instruction ها را تحلیل کند
- constant ها و upvalues را نمایش دهد
- گزارش عملکرد بدهد

## نکته
Lua bytecode format در نسخه‌های مختلف متفاوت است —
این پروژه format Lua 5.4 را target می‌کند.

## کد این جلسه

`code/analyzer.lua` — هستهٔ analyzer.
`code/decoder.lua` — bytecode decoder.
`code/main.lua` — دمو.
