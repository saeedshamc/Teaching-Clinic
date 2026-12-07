# جلسه ۲ — نصب و راه‌اندازی Lua

## اهداف یادگیری
- نصب Lua روی Windows / macOS / Linux
- استفاده از REPL (interactive shell)
- اجرای فایل و یک‌خطی‌ها
- ابزارهای همراه: luac، luarocks، busted

## پیش‌نیازها
- جلسه ۱

## نصب روی Windows

### روش ۱: winget (پیشنهادی)
```powershell
winget install DEVCOM.Lua
```

### روش ۲: دانلود دستی
1. به `https://www.lua.org/download.html` بروید
2. `LuaBinaries` برای Windows را دانلود کنید
3. zip را extract کنید و `lua.exe` را در PATH قرار دهید

### بررسی نصب
```bash
lua -v    # Lua 5.4.x
luac -v   # compiler
```

## نصب روی macOS

```bash
brew install lua
# یا برای نسخهٔ خاص:
brew install lua@5.4
```

## نصب روی Linux (Ubuntu/Debian)

```bash
sudo apt install lua5.4
# یا همهٔ نسخه‌ها:
sudo apt install lua5.4 lua5.4-dev
```

## REPL — محیط تعاملی

```bash
lua              # شروع REPL
lua -i           # REPL با دسترسی به آرگومان‌ها
exit() یا Ctrl+D # خروج
```

مثال در REPL:
```
> 1 + 2
3
> x = 10
> x * 2
20
```

## اجرای فایل‌ها

```bash
lua main.lua           # اجرای عادی
lua -e "print('hi')"   # یک‌خطی
lua -i main.lua        # اجرا + ورود به REPL
lua main.lua arg1 arg2 # آرگومان‌ها در ... یا arg table
```

## ابزارهای همراه

| ابزار | کاربرد |
|---|---|
| `luac` | کامپایل به bytecode: `luac -o main.luac main.lua` |
| `luac -p` | فقط بررسی syntax بدون خروجی |
| `luarocks` | پکیج منیجر Lua (مثل npm/gem) |
| `busted` | فریمورک تست (در فاز ۵) |
| `lua-language-server` | تکمیل خودکار و خطایابی در VS Code |

## VS Code setup

```json
// settings.json
"Lua.runtime.version": "Lua 5.4",
"Lua.diagnostics.globals": ["love", "vim"]
```

پیشنهاد: extension `sumneko.lua` یا `LuaLS` را نصب کنید.

## کد این جلسه

`code/repl_demo.lua` یک اسکریپت نمونه است.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
