# جلسه ۱۰۷ — پروژه ۱۲: Terminal UI (TUI)

## اهداف یادگیری
- Terminal UI در Lua
- ANSI escape codes
- layout و widgets
- keyboard input
- notcurses concepts (alternative)

## پیش‌نیازها
- جلسه‌های ۱ تا ۱۰۶
- terminal basics

## صورت مسئله

یک TUI framework در Lua بسازید که:
- ANSI escape codes برای رندر استفاده کند
- widgets (button, input, list, progress) داشته باشد
- keyboard navigation پشتیبانی کند
- layout سیستم داشته باشد
- با notcurses-compatible API کار کند

## نکته
notcurses یک کتابخانهٔ C است — این پروژه یک
pure-Lua alternative با ANSI codes می‌سازد که
مفاهیم مشابهی دارد.

## کد این جلسه

`code/tui/` — framework کامل.
`code/main.lua` — دمو با app نمونه.
