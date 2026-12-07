# جلسه ۷۱ — Capstone: Config Parser

## اهداف یادگیری
- ترکیب همهٔ مفاهیم stdlib
- INI-like config parser کامل
- type coercion
- environment variable support
- validation

## پیش‌نیازها
- جلسه‌های ۱ تا ۷۰

## پروژه

یک config parser کامل بسازید که:
- `key=value` و `[section]` پشتیبانی کند
- type coercion (string→number/boolean)
- `${ENV_VAR}` expansion
- default values
- validation rules
- dotted keys (`server.host`)

## کد این جلسه

`code/config.lua` و `code/main.lua` پیاده‌سازی کامل است.
`project/solution/` نسخهٔ نهایی است.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
