# پروژهٔ ۰۵ — ابزار جست‌وجو با context

این ابزار خط‌های یک متن را با regex می‌سنجد و مثل grep خروجی می‌دهد: شمارهٔ خط،
شمارش، نفی، متن ثابت و خط‌های اطراف.

| گزینه | کار |
|---|---|
| `numbers` | شمارهٔ خط پیش از هر خط |
| `count` | فقط عدد تطابق‌ها |
| `invert` | خط‌های بدون تطابق |
| `ignoreCase` | بی‌توجه به بزرگی حرف |
| `fixed` | متن ساده، نه regex |
| `before` / `after` | خط‌های اطراف تطابق |

```text
([.*+?^${}()|\[\]\\])      escape برای جست‌وجوی متن ثابت
```

## خروجی واقعی JavaScript

```text
--- matches ---
3:2024-05-01 level=error db timeout
5:2024-05-01 level=error cache miss
--- count ---
2
--- inverted ---
2:2024-05-01 level=warn slow request 1200ms
3:2024-05-01 level=error db timeout
5:2024-05-01 level=error cache miss
--- context ---
2-2024-05-01 level=warn slow request 1200ms
3:2024-05-01 level=error db timeout
4-2024-05-01 level=info cached
error → bad pattern: Invalid regular expression: /([/: Unterminated character class
```

## خروجی واقعی پایتون

```text
--- matches ---
3:2024-05-01 level=error db timeout
5:2024-05-01 level=error cache miss
--- count ---
2
--- inverted ---
2:2024-05-01 level=warn slow request 1200ms
3:2024-05-01 level=error db timeout
5:2024-05-01 level=error cache miss
--- context ---
2-2024-05-01 level=warn slow request 1200ms
3:2024-05-01 level=error db timeout
4-2024-05-01 level=info cached
error → bad pattern: unterminated character set at position 1
```

## یافته‌ها

**۱) خط تطابق با `:` و خط context با `-` می‌آید.** خروجی
`2-2024-05-01…` خط قبلی است و `3:…` خط تطابق. همین نشانه‌گذاری در grep هم
هست.

**۲) شمارهٔ خط از یک شروع می‌شود، شاخص آرایه از صفر.** خط سوم متن شمارهٔ `3`
گرفت، نه `2`. تست روی `3:` و `5:` همین را می‌سنجد.

**۳) نفی با شاخص‌های همسایه نمی‌آید.** `invert` سه خط داد: خط‌های ۲، ۳ و ۵.
خط ۴ (`level=info cached`) تطابق داشت و حذف شد.

**۴) متن ثابت نیاز به escape دارد.** `a.b` با `fixed` فقط `a.b` را گرفت. بدون
`fixed` همان الگو `axb` را هم می‌گرفت.

**۵) خطای الگو پیش از پیمایش داده می‌آید.** `([` در زمان ساخت regex خطا داد و
هیچ خطی خوانده نشد. پیام هر دو زبان جداگانه در README آمده است.

**۶) خط‌های context هم‌سایه به یک بلوک می‌رسند.** دو تطابق نزدیک با `expand`
یکی شدند و `--` اضافه نیامد. بلوک‌های دور با `--` جدا می‌شوند.

**۷) الگوی خالی همهٔ خط‌ها را می‌گیرد.** `grep(text, '')` عدد ۵ داد. این همان
رفتار regex است: الگوی خالی در هر جا تطابق دارد.

## اجرا

```bash
node --test            # 13
py -3 -m pytest -q     # 12
node greplite.js
py -3 greplite.py
```
