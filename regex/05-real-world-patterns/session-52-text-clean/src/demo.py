"""نمایش جلسهٔ ۵۲."""

import re
import unicodedata

from text_clean import (
    clean,
    collapse_spaces,
    hashtags,
    mentions,
    persian_to_latin,
    strip_all_tags,
    strip_diacritics,
    strip_tags,
    to_persian_chars,
)

print("=== جلسهٔ ۵۲: پاک‌سازی متن ===")
print(f"clean → {clean('<p>  سلام   دنیا </p>' + chr(10) * 3)!r}")
print(f"strip_diacritics('كِتَابٌ') → {strip_diacritics('كِتَابٌ')!r}")
print(f"to_persian_chars('يك') → {to_persian_chars('يك')!r}")
print(f"persian_to_latin('۱۲۳') → {persian_to_latin('۱۲۳')!r}")
print(f"mentions → {mentions('سلام @Ali_1 و @sara')}")
print(f"hashtags → {hashtags('تست #regex و #متن_فارسی')}")
print()
print("=== تله‌ها ===")
html = '<a title="x > y">link</a>'
print(f"strip_tags   → {strip_tags(html)!r}")
print(f"strip_all_tags → {strip_all_tags(html)!r}")
print()
print("=== فاصله‌های نامرئی ===")
zwnj = "می" + chr(0x200C) + "رود"
print(f"ZWNJ: len={len(zwnj)} collapse={collapse_spaces(zwnj)!r} isspace={chr(0x200C).isspace()}")
print(f"NBSP: isspace={chr(0xA0).isspace()} collapse={collapse_spaces('a' + chr(0xA0) * 2 + 'b')!r}")
print()
print("=== ارقام ===")
D = chr(92) + "d"
mixed = "۱۲۳ و 456"
print(f"{mixed!r} findall([0-9]+) → {re.findall('[0-9]+', mixed)}")
print(f"{mixed!r} findall({D}+) → {re.findall(D + '+', mixed)}")
print()
print("=== نرمال‌سازی یونیکد ===")
arabic = "يك"
persian = "یک"
print(f"NFC(arabic) == persian → {unicodedata.normalize('NFC', arabic) == persian}")
