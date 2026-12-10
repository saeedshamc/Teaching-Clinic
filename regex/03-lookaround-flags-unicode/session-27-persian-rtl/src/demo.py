"""خروجی واقعی جلسهٔ ۲۷."""

import json
import re

from patterns import (
    CASES,
    count_words,
    has_tatweel,
    has_zwnj,
    remove_bidi_marks,
    strip_diacritics,
)

print("=== جلسهٔ ۲۷: متن فارسی/عربی و RTL ===")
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

print("=== نیم‌فاصله ===")
for text in ["می\u200cخواهم", "می خواهم"]:
    print(f"{text!r} → length {len(text)}, words {count_words(text)}, zwnj {has_zwnj(text)}")
print(f"json نیم‌فاصله → {json.dumps('می\u200cخواهم')}")
print(f"replace → {'می\u200cخواهم'.replace(chr(0x200C), '')!r}")

print("")
print("=== اعراب ===")
for text in ["مُحَمَّد", "محمد"]:
    print(f"{text!r} → length {len(text)}, without {strip_diacritics(text)!r}")

print("")
print("=== نشانه‌های جهت ===")
for text in ["\u200Fمتن", "\u202Bمتن", "متن"]:
    print(f"{text!r} → {remove_bidi_marks(text)!r}")

print("")
print("=== کشیده ===")
for text in ["ســـلام", "سلام"]:
    print(f"{text!r} → tatweel {has_tatweel(text)}, without {text.replace(chr(0x640), '')!r}")

print("")
print("=== ارقام ===")
print(f"re.search(r'^[۰-۹]+$', '۱۲۳') → {re.search(r'^[۰-۹]+$', '۱۲۳') is not None}")
print(f"re.search(r'^[۰-۹]+$', '123') → {re.search(r'^[۰-۹]+$', '123') is not None}")
