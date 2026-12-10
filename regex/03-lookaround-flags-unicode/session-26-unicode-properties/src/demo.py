"""خروجی واقعی جلسهٔ ۲۶."""

import re

from patterns import (
    CASES,
    count_letters,
    first_match,
    is_arabic_string,
    is_letter_string,
    letters_and_digits,
)

print("=== جلسهٔ ۲۶: Unicode و propertyها ===")
print(f"تعداد الگوها: {len(CASES)}")
print("")

for i, case in enumerate(CASES, 1):
    print(f"[{i}] {case['name']}")
    print(f"    الگو: {case['pattern']!r}")
    for text in case["positives"]:
        print(f"    ✓ {text!r} → {re.search(case['pattern'], text, case['flags']) is not None}")
    for text in case["negatives"]:
        print(f"    ✗ {text!r} → {re.search(case['pattern'], text, case['flags']) is not None}")
    print(f"    نکته: {case['note']}")
    print("")

print("=== property در re نیست ===")
try:
    re.compile(r"\p{L}")
except re.error as err:
    print(f"re.compile(r'\\p{{L}}') → re.error: {err}")
print(fr"re.compile(r'[^\W\d_]+') → {re.compile(r'[^\W\d_]+')!r}")

print("")
print("=== property در وسط الگو ===")
for text in ["12اب34", "123"]:
    print(f"{text!r} → {first_match(r'[^\W\d_]+', 0, text)!r}")

print("")
print("=== شمارش حرف‌ها ===")
for text in ["a1ب!😀", "123", ""]:
    print(f"{text!r} → {count_letters(text)}")

print("")
print("=== نگه داشتن حرف و رقم ===")
for text in ["a1 ب!", "абв", "😀"]:
    print(f"{text!r} → {letters_and_digits(text)!r}")

print("")
print("=== رشتهٔ حروف و رشتهٔ عربی ===")
print(f"is_letter_string('Ünïcode') → {is_letter_string('Ünïcode')}")
print(f"is_letter_string('ab1') → {is_letter_string('ab1')}")
print(f"is_arabic_string('مرحبا') → {is_arabic_string('مرحبا')}")
print(f"is_arabic_string('hello') → {is_arabic_string('hello')}")
