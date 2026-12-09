"""خروجی واقعی جلسهٔ ۲۴."""

import re

from patterns import (
    CASES,
    first_match,
    matches,
    overlapping_pairs,
    separate_units,
    split_at_border,
)

print("=== جلسهٔ ۲۴: ترکیب lookaround ===")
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

print("=== دو طرف، یک تطابق ===")
for p, text in [
    (r"(?<=\$)\d+(?=\.\d{2})", "$12.50"),
    (r"(?<!\d)\d{3}(?!\d)", "1234 567"),
    (r"(?<=\d)(?=[A-Za-z])", "10px"),
]:
    print(f"{p} روی {text!r} → {first_match(p, text)!r}")

print("")
print("=== تطابق هم‌پوشان با lookahead ===")
for text in ["abcd", "ab", "a"]:
    print(f"{text!r} → {overlapping_pairs(text)!r}")
print(f"re.findall(r'(?=(\\w\\w))', 'aaaa') → {re.findall(r'(?=(\w\w))', 'aaaa')!r}")

print("")
print("=== درج و برش در مرز رقم و حرف ===")
print(f"separate_units('10px 20em') → {separate_units('10px 20em')!r}")
print(f"split_at_border('10px') → {split_at_border('10px')!r}")
print(f"split_at_border('px10') → {split_at_border('px10')!r}")

print("")
print("=== واژهٔ آخر ===")
for text in ["ab cd", "ab cd ", "ab"]:
    print(f"{text!r} → {first_match(r'(?<=\s)\S+(?=$)', text)!r}")

print("")
print("=== سه شرط روی هم ===")
heavy = re.compile(r"^(?=[^@]+@[^@]+$)(?=.*[A-Z])(?=.*\d).{8,}$")
for text in ["Abc12345x@mail.com", "abc12345x@mail.com", "Abc12345x"]:
    print(f"{text!r} → {heavy.search(text) is not None}")
