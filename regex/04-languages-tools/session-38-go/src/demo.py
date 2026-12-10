"""خروجی واقعی معادل‌های پایتون جلسهٔ ۳۸."""

import re

from patterns import bracket_words, double_digits, find_all, split_limit

print("=== پایتون در مقایسه با Go ===")
print(f"find_all('ab 12 cd') → {find_all('ab 12 cd', r'[a-z]+')!r}")
print(f"double_digits('a1b2') → {double_digits('a1b2')!r}")
print(f"bracket_words('ab 12 cd') → {bracket_words('ab 12 cd')!r}")
print(f"split_limit('a,b,c', 2) → {split_limit('a,b,c', 2)!r}")
print(f"\\d روی ۱۲۳ → {re.search(r'\d', '۱۲۳') is not None}")
try:
    re.compile(r"a(?=b)")
    print("lookahead → پذیرفته شد")
except re.error as err:
    print(f"lookahead → {err}")
