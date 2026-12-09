"""خروجی واقعی جلسهٔ ۲۲."""

import re

from patterns import CASES, first_match, matches, password_ok, peek_groups

print("=== جلسهٔ ۲۲: lookahead ===")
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

print("=== lookahead چیزی مصرف نمی‌کند ===")
print(f"digit-before-px on '12px 34em' → {first_match(r'\d+(?=px)', '12px 34em')!r}")
print(f"foo-before-bar on 'foobar' → {first_match(r'foo(?=bar)', 'foobar')!r}")
print(f"replace on 'abcabc' → {re.sub(r'(?=abc)', '-', 'abcabc')!r}")

print("")
print("=== تلهٔ lookahead منفی ===")
for p in [r"\d+(?!px)", r"\d+(?![\dpx])", r"\d+\b(?!px)"]:
    print(f"{p} روی '12px 34em' → {first_match(p, '12px 34em')!r}")

print("")
print("=== گروه داخل lookahead ===")
print(peek_groups(r"(?=(\d+))\d", "123"))
print("گروه پر می‌شود، ولی تطابق فقط یک رقم است.")

print("")
print("=== رمز با دو شرط ===")
for text in ["abc12345", "abcdefgh", "12345678", "abc123"]:
    print(f"{text!r} → {password_ok(text)}")

print("")
print("=== نقطه و خط جدید ===")
value = "abc12345" + chr(10)
print(f"dot version on {value!r} → {re.search(r'^(?=.*[a-z])(?=.*\d).{8,}$', value) is not None}")
print(f"any-char version on {value!r} → {re.search(r'^(?=.*[a-z])(?=.*\d)[\s\S]{8,}$', value) is not None}")

print("")
print("=== lookahead در replace ===")
print(f"'aaa' → {re.sub(r'a(?=a)', '-', 'aaa')!r}")
print(f"'fooBar' → {re.sub(r'(?=[A-Z])', '-', 'fooBar')!r}")
