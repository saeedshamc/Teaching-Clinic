# جلسهٔ پایانی — Capstone نهایی

## اهداف این جلسه
- ترکیب تمام مهارت‌های دوره در یک پروژهٔ کامل
- معماری plugin-based
- persistence و error handling
- testing و documentation

## پروژهٔ نهایی: Snippet Manager

یک Snippet Manager CLI بسازید که:
- snippet ها را ذخیره و بازیابی کند
- tag و search داشته باشد
- plugin برای export به فرمت‌های مختلف
- OOP architecture با classes
- persistence با JSON
- error handling جامع
- تست با busted

## ساختار

```
snippets/
├── init.lua           -- main CLI
├── core/
│   ├── snippet.lua    -- Snippet class
│   ├── database.lua   -- persistence
│   ├── search.lua     -- search engine
│   └── tags.lua       -- tag management
├── plugins/
│   ├── export.lua     -- export to formats
│   ├── import.lua     -- import snippets
│   └── stats.lua      -- statistics
└── utils/
    ├── json.lua       -- JSON encode/decode
    └── validation.lua -- input validation
```

## کد این جلسه

`code/snippets/` — پروژهٔ کامل.
`code/main.lua` — CLI demo.
`tests/` — busted tests.
