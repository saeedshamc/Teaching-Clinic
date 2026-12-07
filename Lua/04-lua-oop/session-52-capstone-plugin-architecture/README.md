# جلسه ۵۲ — Capstone: Plugin Architecture

## اهداف یادگیری
- plugin system با metatables
- dynamic loading
- hook/callback system
- plugin lifecycle

## پیش‌نیازها
- جلسه‌های ۳۶ تا ۵۱

## پروژه

یک plugin architecture بسازید:
- `Plugin` base class: `init()`, `update(dt)`, `destroy()`
- `PluginManager` برای register/enable/disable
- `HookSystem` برای event-driven plugins
- چند نمونه plugin (Logger, Metrics, Cache)

## کد این جلسه

`code/main.lua` و `project/solution/plugin_arch.lua` کامل است.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
