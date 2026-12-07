# پاسخ تمرین‌های جلسه ۲

## آسان

### ۱. نسخه
```bash
lua -v  # Lua 5.4.6
```

### ۲. REPL
```bash
lua
> 2 + 3
5
```

## متوسط

### ۳. luac -p
```bash
luac -p code/repl_demo.lua  # بدون خروجی = syntax OK
```

### ۴. lua -e
```bash
lua -e "print('hello')"
```

## سخت

### ۵. luarocks
```bash
luarocks --version
luarocks install luasocket  # مثال نصب پکیج
```

### ۶. VS Code
```json
// .vscode/settings.json
{
  "Lua.runtime.version": "Lua 5.4"
}
```
