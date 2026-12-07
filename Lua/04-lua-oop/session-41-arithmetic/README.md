# جلسه ۴۱ — عملگرهای حسابی (`__add` و...)

## اهداف یادگیری
- `__add`, `__sub`, `__mul`, `__div`, `__mod`, `__pow`, `__unm`
- operator overloading
- ساخت typeهای عددی سفارشی (Vector, Complex, Money)

## پیش‌نیازها
- جلسه‌های ۳۶ تا ۴۰

## metamethodهای حسابی

| عملگر | metamethod |
|---|---|
| `+` | `__add` |
| `-` | `__sub` |
| `*` | `__mul` |
| `/` | `__div` |
| `%` | `__mod` |
| `^` | `__pow` |
| `-x` | `__unm` |
| `//` | `__idiv` |
| `&`, `|`, `~`, `<<`, `>>` | bitwise |

## نکتهٔ مهم

اگر operand اول primitive باشد، metamethod operand دوم چک می‌شود. برای number/string metamethodها وجود دارد.

## کد این جلسه

`code/main.lua` Vector و Complex number را با operator overloading نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
