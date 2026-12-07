# جلسه ۷۵ — مرور Stdlib و Capstone نهایی فاز ۴

## اهداف یادگیری
- مرور کامل stdlib که در فاز ۴ آموختید
- ترکیب Time/Date، String، Enumerable، Exceptions، Benchmark
- طراحی یک ابزار واقعی با چند قابلیت stdlib
- ارزیابی نهایی مهارت‌های فاز ۴

## نقشهٔ راه مرور

| جلسه | مبحث | نکتهٔ کلیدی |
|---|---|---|
| ۵۶ | Time و Date | `Time.now`، `Date.today`، `require 'date'` |
| ۵۷ | String scanning | `scan`، `sub`/`gsub` با regex، `String#[]` |
| ۵۸ | Marshal | `Marshal.dump/load` برای serialization |
| ۵۹ | Time advanced | Time zones، `strftime`، arithmetic |
| ۶۰ | Date arithmetic | `Date#+`، `Date#-`، `Date.parse` |
| ۶۱ | String format | `format`/`sprintf`، `%d %s %f %x` |
| ۶۲ | Regex deep dive | named groups، lookahead، `\A \z` anchors |
| ۶۳ | Pattern matching | `case/in` با array/hash/guard |
| ۶۴ | UTF-8 | `unicode_normalize`، encoding |
| ۶۵ | Bitwise | `& | ^ ~ << >>` روی Integer |
| ۶۶ | Enumerable advanced | `tally`، `chunk_while`، `each_with_object` |
| ۶۷–۶۹ | Exceptions | custom errors، `raise`/`catch`/`throw` |
| ۷۰ | Benchmark | `Benchmark.bm`، `benchmark-ips` |
| ۷۱ | Debugging | `binding.irb`، logger، backtrace |
| ۷۲–۷۴ | Capstoneها | Config parser، Log analyzer، CSV/JSON ETL |

## چک‌لیست مهارت‌ها

- [ ] تاریخ و زمان را parse، format و محاسبه کنید
- [ ] Stringها را با regex قدرتمند پردازش کنید
- [ ] Objectها را serialize/deserialize کنید
- [ ] Pattern matching برای data validation استفاده کنید
- [ ] Enumerable را برای transformation pipeline به کار ببرید
- [ ] Exception hierarchy طراحی کنید
- [ ] Performance را benchmark کنید
- [ ] ETL pipeline (Extract-Transform-Load) بسازید

## Capstone نهایی فاز ۴

یک **System Monitor Dashboard** بسازید که:
- لاگ‌های سیستم را از چند source بخواند (syslog، JSON، CSV)
- Entryها را parse و validate کند (regex + pattern matching)
- آمار real-time محاسبه کند (counts، rates، top items)
- گزارش HTML/JSON/CSV export کند
- Benchmark کند و performance report دهد

`code/main.rb` را اجرا کنید تا همهٔ مفاهیم کلیدی مرور شوند.

## پروژهٔ عملی

`project/PROJECT.md` — یک CLI tool کامل با تمام stdlib.

## منابع
- Ruby docs: https://docs.ruby-lang.org/
- Ruby Style Guide: https://rubystyle.guide/
