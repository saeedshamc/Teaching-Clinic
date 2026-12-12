"""نمایش جلسهٔ ۵۳."""

import re

from backtracking import doubling_steps, measure

print("=== جلسهٔ ۵۳: هزینهٔ backtracking ===")
failing = "a" * 18 + "b"
for name, pattern in [
    ("^a+$", re.compile(r"^a+$")),
    ("^(a+)+$", re.compile(r"^(a+)+$")),
    ("^a*a*$", re.compile(r"^a*a*$")),
    ("a+$", re.compile(r"a+$")),
]:
    print(f"{name:10} failing={pattern.search(failing) is not None!s:5} {measure(pattern, failing):.3f}ms")
print()
print("=== رشد با اندازهٔ ورودی (الگوی کند) ===")
for step in doubling_steps(re.compile(r"^(a+)+$"), lambda n: "a" * n + "b", [12, 16, 20, 22]):
    print(f"n={step['size']:2} → {step['ms']:.3f}ms")
print()
print("=== رشد با اندازهٔ ورودی (الگوی خطی) ===")
for step in doubling_steps(re.compile(r"^a+$"), lambda n: "a" * n + "b", [12, 16, 20, 22]):
    print(f"n={step['size']:2} → {step['ms']:.3f}ms")
print()
print("=== حالت موفق ===")
success = "a" * 18
print(f"^(a+)+$ روی ورودی موفق → {measure(re.compile(r'^(a+)+$'), success):.3f}ms")
print(f"^a+$ روی ورودی موفق → {measure(re.compile(r'^a+$'), success):.3f}ms")
