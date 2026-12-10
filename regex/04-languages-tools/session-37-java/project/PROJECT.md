# پروژهٔ جلسهٔ ۳۷ — تجزیهٔ متن در Java

## کارها

1. `phoneParts` — شکستن `021-1234` با گروه نام‌دار.
2. `replaceWords` — گذاشتن هر واژه در قلاب.
3. `splitLimit` — برش با حد و نگه‌داشتن بقیه.
4. `quoteLiteral` — امن‌کردن `a.b`.
5. تست: `node --test` و `py -3 -m pytest -q`، و برای Java: `probe/Probe.java`.

## نکته‌ها

- `Pattern.quote` معادل `\Q...\E` است.
- `Matcher.quoteReplacement` جایگزینی را خام نگه می‌دارد.
- `\d` در Java 17 بدون `UNICODE_CHARACTER_CLASS` فقط ASCII است.
- Java lookbehind متغیر را می‌پذیرد؛ Python نه.
