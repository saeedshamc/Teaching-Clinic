# جلسه ۹۹ — پروژه ۴: Static Site Generator

## اهداف یادگیری
- file system traversal
- template engine
- content management
- asset pipeline
- build system

## پیش‌نیازها
- جلسه‌های ۱ تا ۹۸

## صورت مسئله

یک static site generator بسازید که:
- محتوای markdown را بخواند
- template ها را اعمال کند
- navigation بسازد
- index/rss تولید کند
- assets را copy کند
- build به پوشهٔ dist/

## ساختار

```
site/
├── content/
│   ├── index.md
│   ├── about.md
│   └── posts/
│       ├── post1.md
│       └── post2.md
├── templates/
│   ├── base.html
│   └── post.html
├── assets/
│   ├── style.css
│   └── script.js
└── config.lua
```

## کد این جلسه

`code/ssg.lua` — generator کامل.
`code/main.lua` — دمو.
`project/solution/` — نسخهٔ نهایی.
