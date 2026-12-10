"""خروجی واقعی معادل‌های پایتون جلسهٔ ۳۷."""

import re

from patterns import quote_literal, replace_words, split_limit

print("=== پایتون در مقایسه با Java ===")
print(f"replace_words('ab 12 cd') → {replace_words('ab 12 cd')!r}")
print(f"split_limit('a,b,c', 2) → {split_limit('a,b,c', 2)!r}")
print(f"quote_literal('a.b') → {quote_literal('a.b')!r}")
try:
    re.compile(r"\Qa.b\E")
except re.error as err:
    print(f"\\Q...\\E → re.error: {err}")
try:
    re.compile(r"(?<=a+)b")
except re.error as err:
    print(f"(?<=a+)b → re.error: {err}")
print(f"posessive a++b روی aaab → {re.fullmatch(r'a++b', 'aaab') is not None}")
