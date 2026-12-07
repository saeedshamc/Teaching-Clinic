# جلسه ۹۷ — پروژه ۲: Markdown to HTML Converter

## اهداف یادگیری
- parser برای markup language
- recursive descent parsing
- HTML generation
- code blocks و syntax highlighting
- table support

## پیش‌نیازها
- جلسه‌های ۱ تا ۹۶

## صورت مسئله

یک Markdown → HTML converter بسازید که پشتیبانی کند:
- headers (# تا ######)
- bold/italic (**bold**, *italic*)
- code blocks (```)
- inline code (`code`)
- lists (- item, 1. item)
- links [text](url)
- images ![alt](url)
- tables
- blockquotes

## کد این جلسه

`code/markdown.lua` — parser کامل.
`code/main.lua` — دمو.
`project/solution/` — نسخهٔ نهایی با template.
