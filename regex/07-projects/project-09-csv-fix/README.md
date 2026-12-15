# پروژهٔ ۰۹ — ترمیم CSV شکسته

این ابزار CSV خراب را می‌خواند و درست می‌نویسد: نقل‌قول چندخطی، نقل‌قول تکراری
`""`، نقل‌قول اضافه داخل فیلد، متن بعد از نقل‌قول، فاصلهٔ اضافه، و کم و زیاد
بودن ستون‌ها. هر تعمیر با شمارهٔ خط گزارش می‌شود.

| مشکل | تعمیر |
|---|---|
| `\r\n` | تبدیل به `\n` |
| نقل‌قول باز در پایان خط | خط بعد به همان رکورد وصل می‌شود |
| `"say "hi" now"` | نقل‌قول داخلی لیترال می‌شود و خروجی `""` می‌گیرد |
| `"extra" here` | `here` به فیلد اضافه می‌شود |
| ستون کم | با فیلد خالی پر می‌شود |
| ستون زیاد | فیلدهای اضافه در ستون آخر ادغام می‌شوند |

```text
(?:\r\n?)       نرمال‌سازی خط
/"/g            شمارش نقل‌قول برای تشخیص نقل‌قول باز (زوج یا فرد)
[",\n]          فیلدی که باید در خروجی نقل‌قول بگیرد
```

## خروجی واقعی JavaScript

```text
--- csv ---
id,name,city
1,Ali,Tehran
2,"Reza, Jr",Shiraz
3,"line one
line two",Isfahan
4,"say ""hi"" now",Tabriz
5,extra text here,Kish
6,Short,
--- fixes ---
line 4: unclosed quote joined with next line
line 6: stray quote inside quoted field
line 6: stray quote inside quoted field
line 7: text after closing quote
line 8: padded 1 missing fields
```

## خروجی واقعی پایتون

```text
--- csv ---
id,name,city
1,Ali,Tehran
2,"Reza, Jr",Shiraz
3,"line one
line two",Isfahan
4,"say ""hi"" now",Tabriz
5,extra text here,Kish
6,Short,
--- fixes ---
line 4: unclosed quote joined with next line
line 6: stray quote inside quoted field
line 6: stray quote inside quoted field
line 7: text after closing quote
line 8: padded 1 missing fields
```

## یافته‌ها

**۱) شمارش زوج/فرد نقل‌قول، نقل‌قول باز را پیدا می‌کند.** خط `3,"line one`
سه نقل‌قول داشت (فرد) و خط بعد به آن وصل شد. بعد از وصل، چهار نقل‌قول شد
(زوج) و رکورد بسته شد. نقل‌قول تکراری `""` دو تا شمرده می‌شود و زوجیت را
به هم نمی‌زند.

**۲) خطای رکورد چندخطی شمارهٔ خط شروع را دارد.** خط چهارم باز شد و خط پنجم
وصل شد؛ پیام `line 4: unclosed quote joined with next line` است. خط‌های بعد
شمارهٔ واقعی خودشان را دارند (خط ۶ برای رکورد `4,...`).

**۳) تشخیص نقل‌قول بسته با نگاه به بقیهٔ خط است.** یک `"` بسته است اگر تا کامای
بعدی هیچ `"` دیگری نباشد. با همین قاعده:
- در `"say "hi" now"`، دو `"` داخلی اضافه بودند و لیترال شدند (دو پیام
  `stray quote`).
- در `"extra text" here`، `"` بعد از `text` بسته بود و `here` به فیلد اضافه شد
  (`text after closing quote`).

**۴) شمردن ستون‌ها با `columns` انجام می‌شود.** رکورد `6,Short` فقط دو فیلد
داشت و با یک فیلد خالی به سه رسید (`padded 1 missing fields`). رکورد با فیلد
زیاد، فیلدهای اضافه را با کاما در ستون آخر ادغام می‌کند و خروجی نقل‌قول
می‌گیرد.

**۵) خروجی با نقل‌قول دور سالم است.** فیلدی که کاما، نقل‌قول یا خط جدید دارد
نقل‌قول می‌گیرد و `"` داخلی‌اش دو برابر می‌شود. تست چرخش نشان داد خروجی یک
بار دیگر خوانده می‌شود، بدون هیچ تعمیر جدید و با همان متن.

**۶) خط خالی و CRLF حذف می‌شوند.** خط خالی رکورد نمی‌سازد و `\r\n` به `\n`
تبدیل شد.

**۷) فاصلهٔ اضافه با `trim` و گزارش می‌شود.** `1, Ali , Tehran` فیلدهای `Ali`
و `Tehran` داد و دو پیام `trimmed spaces around field`.

**۸) ورودی خالی خروجی خالی می‌دهد.** نه رکورد و نه تعمیر.

## اجرا

```bash
node --test            # 16
py -3 -m pytest -q     # 16
node csvfix.js
py -3 csvfix.py
```
