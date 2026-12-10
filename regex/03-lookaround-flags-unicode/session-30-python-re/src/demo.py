"""خروجی واقعی جلسهٔ ۳۰."""

import re

import regex

from patterns import (
    CASES,
    escaped_literal,
    first_number,
    full_digits,
    match_vs_search,
    pairs_named,
    replace_numbers,
    split_limited,
)

print("=== جلسهٔ ۳۰: Python re و regex ===")
print(f"نسخهٔ regex: {regex.__version__}")
print(f"تعداد الگوها: {len(CASES)}")
print("")

for i, case in enumerate(CASES, 1):
    print(f"[{i}] {case['name']}")
    print(f"    الگو: {case['pattern']!r}")
    for value in case["positives"]:
        print(f"    ✓ {value!r} → {re.search(case['pattern'], value, case['flags']) is not None}")
    for value in case["negatives"]:
        print(f"    ✗ {value!r} → {re.search(case['pattern'], value, case['flags']) is not None}")
    print(f"    نکته: {case['note']}")
    print("")

print("=== match، search، fullmatch ===")
for value in ["ab12", "12ab"]:
    print(f"{value!r} → {match_vs_search(value)!r}")
print(f"full_digits('123a') → {full_digits('123a')}")
print(f"re.fullmatch(r'\\d+', '123') → {re.fullmatch(r'\d+', '123')!r}")

print("")
print("=== finditer و گروه‌های نام‌دار ===")
print(f"first_number('ab12cd') → {first_number('ab12cd')!r}")
print(f"pairs_named('a=1 x=22') → {pairs_named('a=1 x=22')!r}")
print(f"re.findall(r'(\\w)(\\d)', 'a1b2') → {re.findall(r'(\w)(\d)', 'a1b2')!r}")

print("")
print("=== sub و split ===")
print(f"replace_numbers('a1b2') → {replace_numbers('a1b2')!r}")
print(f"split_limited('a,b,c', 1) → {split_limited('a,b,c', 1)!r}")
print(f"split_limited('a,b,c', 0) → {split_limited('a,b,c', 0)!r}")

print("")
print("=== escape ===")
print(f"escaped_literal('a.b') → {escaped_literal('a.b')}")
print(f"re.escape('a.b') → {re.escape('a.b')!r}")

print("")
print("=== ماژول regex: property === ")
print(f"regex.findall(r'\\p{{L}}+', 'سلام abc') → {regex.findall(r'\p{L}+', 'سلام abc')!r}")
print(f"re.findall(r'\\d+', '۱۲۳') → {re.findall(r'\d+', '۱۲۳')!r}")

print("")
print("=== ماژول regex: تطابق هم‌پوشان ===")
print(f"list(regex.finditer('aa', 'aaaa', overlapped=True)) → {[m.span() for m in regex.finditer('aa', 'aaaa', overlapped=True)]}")
print(f"re.findall(r'(?=(aa))', 'aaaa') → {re.findall(r'(?=(aa))', 'aaaa')!r}")

print("")
print("=== ماژول regex: تطابق فازی ===")
m = regex.search(r'(?:hello){e<=1}', 'say hallo now')
print(f"regex.search(r'(?:hello){{e<=1}}', 'say hallo now') → {m!r}")
print(f"regex.fullmatch(r'\\d+', '۱۲۳') → {regex.fullmatch(r'\d+', '۱۲۳')!r}")
