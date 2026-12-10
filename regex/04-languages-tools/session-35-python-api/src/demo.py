"""خروجی واقعی جلسهٔ ۳۵."""

import re

from patterns import (
    CASES,
    compiled,
    expand,
    numbered,
    parse_deadline,
    search_window,
    spans,
    split_keep,
)

print("=== جلسهٔ ۳۵: API پایتون ===")
print(f"تعداد الگوها: {len(CASES)}")
print("")

print("=== subn: جایگزینی با شمارش ===")
print(f"numbered('a1b22') → {numbered('a1b22')!r}")
print(f"numbered('abc') → {numbered('abc')!r}")

print("")
print("=== expand و گروه نام‌دار ===")
print(f"expand('ab 12') → {expand('ab 12')!r}")
print(f"re.sub(r'(?P<w>\\w+)', r'<\\g<w>>', 'ab', count=1) → {re.sub(r'(?P<w>\w+)', r'<\g<w>>', 'ab', count=1)!r}")

print("")
print("=== split با گروه گرفتن ===")
print(f"split_keep('a1b22c') → {split_keep('a1b22c')!r}")
print(f"re.split(r'\\s+', 'a b') → {re.split(r'\s+', 'a b')!r}")

print("")
print("=== finditer و span ===")
print(f"spans('ab 12 cd') → {spans('ab 12 cd')!r}")
for m in re.finditer(r"\d+", "a12b34"):
    print(f"  {m.group(0)!r} → {m.span()}")

print("")
print("=== الگوی VERBOSE ===")
print(f"DEADLINE.pattern → {__import__('patterns').DEADLINE.pattern!r}")
print(f"parse_deadline('2026-12') → {parse_deadline('2026-12')!r}")
print(f"parse_deadline('2026 - 12') → {parse_deadline('2026 - 12')!r}")
print(f"parse_deadline('2026-1') → {parse_deadline('2026-1')!r}")

print("")
print("=== pos و endpos ===")
print(f"search_window('a12b34', 1, 3) → {search_window('a12b34', 1, 3)!r}")
print(f"search_window('a12b34', 2, 4) → {search_window('a12b34', 2, 4)!r}")
print(f"search_window('a12b34', 4, 4) → {search_window('a12b34', 4, 4)!r}")

print("")
print("=== الگوی کامپایل‌شده ===")
p = compiled(r"^\d+$")
print(f"p.fullmatch('123') → {p.fullmatch('123')!r}")
print(f"p.fullmatch('12a') → {p.fullmatch('12a')!r}")
print(f"p.pattern → {p.pattern!r}")
print(f"re.compile cache → {re.compile(r'^\d+$') is p}")
