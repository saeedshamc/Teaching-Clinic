# جلسه ۱۰۲ — پروژه ۷: Neovim Plugin

## اهداف یادگیری
- ساخت plugin برای Neovim با Lua
- vim API (buffers, windows, commands)
- autocmd و keymaps
- plugin lifecycle

## پیش‌نیازها
- جلسه‌های ۱ تا ۱۰۱
- آشنایی با Neovim

## صورت مسئله

یک Neovim plugin بسازید که:
- دستور custom اضافه کند
- statusline سفارشی نمایش دهد
- syntax highlighting بهبود دهد
- با Lua نوشته شده باشد

## ساختار plugin

```
myplugin/
├── lua/
│   └── myplugin/
│       ├── init.lua      -- entry point
│       ├── config.lua    -- تنظیمات
│       └── commands.lua  -- دستورات
└── plugin/
    └── myplugin.lua      -- loader
```

## کد این جلسه

`code/myplugin/` — plugin کامل.
`code/vim_stub.lua` — شبیه‌سازی vim API برای تست.
`code/main.lua` — دمو.
