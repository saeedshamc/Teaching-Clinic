"""خروجی واقعی جلسهٔ ۱۴."""

import re

from patterns import CASES, first_match, matches

print("=== جلسهٔ ۱۴: backreference ===")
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

print("=== backreference متن را مقایسه می‌کند ===")
for text in ["hello hello", "hello world"]:
    with_ref = re.search(r"^(\w+) \1$", text) is not None
    without = re.search(r"^(\w+) \w+$", text) is not None
    print(f"{text!r} → با \\1: {with_ref} | بدون \\1: {without}")

print("")
print("=== حساسیت به حرف بزرگ ===")
print(
    "Hello hello با \\1:",
    re.search(r"^(\w+) \1$", "Hello hello") is not None,
    "| با پرچم I:",
    re.search(r"^(\w+) \1$", "Hello hello", re.I) is not None,
)

print("")
print("=== backreference نام‌دار ===")
quote = re.compile(r'^(?P<q>["\']).*(?P=q)$')
for text in ['"ab"', "'ab'", '"ab\'']:
    print(f"{text!r} → {quote.search(text) is not None}")

print("")
print("=== گروه ناموجود: Python خطا می‌دهد ===")
try:
    re.compile(r"(a)\2")
except re.error as error:
    print(f"(a)\\2 → {type(error).__name__}: {error}")

print("")
print("=== نحو \\k<q> در Python نیست ===")
try:
    re.compile(r"(?P<q>[\"']).*\k<q>$")
except re.error as error:
    print(f"\\k<q> → {type(error).__name__}: {error}")

print("")
print("=== جایگزینی با backreference ===")
for text in ["the the cat", "a a a b"]:
    print(f"{text!r} → {re.sub(r'\b(\w+)\s+\1\b', r'\1', text, flags=re.I)!r}")
print("یک بار sub برای 'a a a b' کافی نیست؛ باید تا پایدار شدن تکرار شود.")

print("")
print("=== گروه از match خوانده می‌شود ===")
m = first_match(CASES[5], "abba")
print(f"پالندروم abba → گروه ۱: {m.group(1)!r} | گروه ۲: {m.group(2)!r}")
