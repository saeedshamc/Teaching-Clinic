"""خروجی واقعی جلسهٔ ۱۹."""

import re

from patterns import CASES, atomic_alternation, matches, plain_alternation

print("=== جلسهٔ ۱۹: گروه اتمیک ===")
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

print("=== گروه اتمیک در Python هست ===")
m = re.search(r"^(?>(a+))b$", "aaab")
print(f"^(?>(a+))b$ روی 'aaab' → {m.group(0)!r} | گروه ۱: {m.group(1)!r}")

print("")
print("=== اتمیک روی alternation انتخاب را قفل می‌کند ===")
for text in ["abc", "ac"]:
    print(
        f"{text!r} → اتمیک: {atomic_alternation(text)} | ساده: {plain_alternation(text)}"
    )

print("")
print("=== اتمیک در برابر possessive و حریص ===")
for pattern in [r"^(?>a*)a$", r"^a*+a$", r"^a*a$"]:
    m = re.search(pattern, "aaa")
    print(f"{pattern} روی 'aaa' → {m.group(0) if m else None!r}")

print("")
print("=== نقل‌قول: اتمیک در برابر حریص ===")
for pattern in [r'^"(?>[^"]*)"$', r'^".*"$']:
    m = re.search(pattern, '"a"b"')
    print(f"{pattern} روی '\"a\"b\"' → {m.group(0) if m else None!r}")
