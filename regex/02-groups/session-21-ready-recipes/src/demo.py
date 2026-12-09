"""خروجی واقعی جلسهٔ ۲۱."""

import re

from patterns import (
    CASES,
    all_matches,
    find_quoted,
    matches,
    parse_key_value,
    split_csv,
    split_lines,
    strip_comments,
    trim,
)

print("=== جلسهٔ ۲۱: دستورهای آماده و تله‌های حریصی ===")
print(f"تعداد الگوها: {len(CASES)}")
print("")

for i, case in enumerate(CASES, 1):
    print(f"[{i}] {case['name']}")
    print(f"    الگو: {case['pattern']}")
    for text in case["positives"]:
        print(f"    ✓ {text!r} → {matches(case, text)}")
    for text in case["negatives"]:
        print(f"    ✗ {text!r} → {matches(case, text)}")
    print(f"    نکته: {case['note']}")
    print("")

print("=== تلهٔ حریصی روی تگ ===")
for p in [r"<b>.*</b>", r"<b>.*?</b>", r"^<b>.*?</b>$"]:
    m = re.search(p, "<b>x</b><b>y</b>")
    print(f"{p} → {m.group(0)!r}" if m else f"{p} → None")

print("")
print("=== نقطه و خط جدید ===")
print(f"a.*b روی 'a\\nb' → {re.search(r'a.*b', 'a' + chr(10) + 'b') is not None}")
print(f"a[sS]*b روی 'a\\nb' → {re.search(r'a[\s\S]*b', 'a' + chr(10) + 'b') is not None}")
print(f"^.*$ روی 'a\\nb' → {re.search(r'^.*$', 'a' + chr(10) + 'b') is not None}")
print(f"^.*$ با re.M روی 'a\\nb' → {re.search(r'^.*$', 'a' + chr(10) + 'b', re.M) is not None}")

print("")
print("=== گروه تکراری فقط آخرین را نگه می‌دارد ===")
print(f"(w)+ روی 'ab' → گروه ۱: {re.search(r'(\w)+', 'ab').group(1)!r}")

print("")
print("=== دستورهای آماده ===")
print(f"trim('  a  ') → {trim('  a  ')!r}")
print(f"split_csv('a, b ,c') → {split_csv('a, b ,c')}")
print(f"split_lines('a\\nb\\r\\nc') → {split_lines('a' + chr(10) + 'b' + chr(13) + chr(10) + 'c')}")
print(f"parse_key_value('key = value  ') → {parse_key_value('key = value  ')}")
print(f"find_quoted('say \"hi\" and \"bye\"') → {find_quoted('say \"hi\" and \"bye\"')}")
print("strip_comments  روی سه خط با کامنت:")
print(f"  → {strip_comments('# top' + chr(10) + 'key = value  # note' + chr(10) + chr(10) + 'other = 2')}")

print("")
print("=== $ در Python و خط جدید ===")
print(f"digit-dollar on '123\\n' → {re.search(r'^\d+$', '123' + chr(10)) is not None}")
print(f"digit-Z on '123\\n' → {re.search(r'^\d+\Z', '123' + chr(10)) is not None}")
print(f"fullmatch digit on '123\\n' → {re.fullmatch(r'\d+', '123' + chr(10)) is not None}")
