# جلسهٔ ۳۵ — API پایتون در عمل

جلسهٔ ۳۰ با `re` آشنا شد. این جلسه API را در کار واقعی نشان می‌دهد:
`re.subn`، `m.expand`، `\g<name>`، `re.split` با گروه، `re.VERBOSE`،
`search(pos, endpos)` و الگوی کامپایل‌شده. هر تابع معادل JavaScript هم دارد.

## اهداف یادگیری

- `subn` را برای متن و شمارش به کار ببرید.
- `\g<name>` را در جایگزینی بنویسید.
- بدانید `re.split` با گروه، جداکننده را نگه می‌دارد.
- الگوی طولانی را با `re.VERBOSE` بخوانید.
- بازهٔ جستجو را با `pos` و `endpos` محدود کنید.

## الگوها

| # | نیاز | الگو |
|---|---|---|
| ۱ | گروه نام‌دار | `(?P<word>[A-Za-z]+)` |
| ۲ | تاریخ | `^(?P<year>\d{4})-(?P<month>\d{2})$` |
| ۳ | عدد | `\d+` |
| ۴ | ایمیل ساده | `\w+@\w+\.\w+` |
| ۵ | فاصله | `\s+` |
| ۶ | رنگ هگزا | `#(?:[0-9a-f]{6})` |

## خروجی واقعی

```text
=== subn: جایگزینی با شمارش ===
numbered('a1b22') → {'text': 'a#b#', 'count': 2}
numbered('abc') → {'text': 'abc', 'count': 0}

=== expand و گروه نام‌دار ===
expand('ab 12') → '[ab] 12'
re.sub(r'(?P<w>\w+)', r'<\g<w>>', 'ab', count=1) → '<ab>'

=== split با گروه گرفتن ===
split_keep('a1b22c') → ['a', '1', 'b', '22', 'c']
re.split(r'\s+', 'a b') → ['a', 'b']

=== finditer و span ===
spans('ab 12 cd') → [['ab', [0, 2]], ['cd', [6, 8]]]
  '12' → (1, 3)
  '34' → (4, 6)

=== الگوی VERBOSE ===
parse_deadline('2026-12') → {'year': '2026', 'month': '12'}
parse_deadline('2026 - 12') → {'year': '2026', 'month': '12'}
parse_deadline('2026-1') → None

=== pos و endpos ===
search_window('a12b34', 1, 3) → '12'
search_window('a12b34', 2, 4) → '2'
search_window('a12b34', 4, 4) → None
```

JavaScript:

```text
numbered('a1b22') → {"text":"a#b#","count":2}
expand('ab 12') → "[ab] 12"
splitKeep('a1b22c') → ["a","1","b","22","c"]
spans('ab 12 cd') → [["ab",[0,2]],["cd",[6,8]]]
/^\d+$/.test('123') → true
/^\d+$/.test('12a') → false
new RegExp('(?x) a') → SyntaxError: Invalid regular expression: /(?x) a/: Invalid group
```

## یافته‌های واقعی

**۱) `endpos` رشته را می‌برد، نه اینکه مرز تطابق باشد.** برای `'a12b34'`
با `pos=2, endpos=4` متن دیده‌شده `'2b'` است و پاسخ `'2'` می‌شود. برای گرفتن
`'12'` باید `pos=1, endpos=3` بدهی.

**۲) `re.split` با گروه، جداکننده را نگه می‌دارد.** `re.split(r'(\d+)', ...)`
عددها را هم در خروجی می‌آورد؛ بدون گروه لازم نیست.

**۳) `re.subn` هم متن و هم تعداد می‌دهد.** دو `sub` و `findall` جدا لازم نیست.

**۴) `re.VERBOSE` فاصله و خط جدید و کامنت را نادیده می‌گیرد.** برای الگوی
چندخطی خوانا لازم است؛ ولی فاصلهٔ واقعی را باید با `\s` یا `[ ]` بنویسی.

**۵) JS معادل `(?x)` ندارد.** `new RegExp('(?x) a')` خطای
`Invalid group` می‌دهد؛ در JS الگو را تک‌خطی بنویس.

**۶) `re.compile` کش دارد** ولی برای اطمینان به `is` تکیه نکن؛ الگوی
کامپایل‌شده را در متغیر ماژول نگه دار.

## تفاوت‌ها

| موضوع | Python | JS |
|---|---|---|
| جایگزینی با شمارش | `subn` | `match` + `replace` |
| الگوی جایگزینی | `\g<name>` | `$<name>` |
| برش با جداکننده | `re.split` با گروه | `split` با گروه |
| خوانایی الگو | `re.VERBOSE` | ندارد |
| بازهٔ جستجو | `pos/endpos` | `lastIndex` و `slice` |

## خطاهای رایج

1. **`endpos` را مرز تطابق پنداشتن** → پاسخ کوتاه‌تر می‌شود.
2. **`\g<name>` در JS** → کار نمی‌کند؛ `$<name>` بنویس.
3. **`re.VERBOSE` و فاصلهٔ واقعی** → فاصله نادیده گرفته می‌شود.
4. **گروه گرفتن در `split`** → خروجی طولانی‌تر از انتظار.
5. **`subn` و بی‌توجهی به count** → گزارش اشتباه.
6. **`expand` روی match ناموجود** → `AttributeError`.

## پروژه

گزارش‌ساز لاگ: تاریخ، پوشاندن عدد، بازهٔ واژه‌ها، برش عددی، قلاب اولین واژه
و جستجو در پنجره.

## تست‌ها

```bash
cd src && py -3 -m pytest -q          # 14
cd src && node --test                 # 12
cd solutions && py -3 -m pytest -q    # 6
cd solutions && node --test           # 5
cd project/solution && py -3 -m pytest -q  # 6
cd project/solution && node --test    # 5
```

## جلسهٔ بعد

**PHP و PCRE** — `preg_match`، `preg_replace_callback`، الگوهای `u` و `x`.
