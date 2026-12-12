"""نمایش جلسهٔ ۵۷."""

import time

from safe_re2 import analyze, engine_hint, to_go_syntax

print("=== جلسهٔ ۵۷: زیرمجموعهٔ خطی و RE2 ===")
samples = [
    r"^\d{3}-\d{4}$",
    r"^[a-z]+@[a-z]+\.[a-z]{2,}$",
    "(?=.*[A-Z]).{8,}",
    r"(a)\1",
    "(?>a+)b",
    r"(?<year>\d{4})-(?<month>\d{2})",
]
for source in samples:
    result = analyze(source)
    engine = engine_hint(source)
    print(f"{source:34} linear={result['linear']!s:5} engine={engine:4} {result['unsupported']}")
print()
print("=== تبدیل نام گروه برای Go ===")
print(r"(?<year>\d{4})" + " → " + to_go_syntax(r"(?<year>\d{4})"))
print()
print("=== همان الگو در دو موتور (اندازهٔ کوچک) ===")
import re

value = "a" * 22 + "b"
start = time.perf_counter()
re.search(r"^(a+)+$", value)
print(f"Python (backtracking) n=22 → {(time.perf_counter() - start) * 1000:.3f}ms")
print("Go (RE2) را با «go run src/re2_probe.go» بسنج")
