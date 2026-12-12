"""نمایش جلسهٔ ۵۵."""

import re
import time

from redos import MAX_INPUT, attack_inputs, defense_report, guard_input, looks_risky, safe_match, verdict

print("=== جلسهٔ ۵۵: ReDoS و دفاع ===")
print(f"سقف ورودی = {MAX_INPUT} نویسه")
print(f"guard_input('a'*600) → {guard_input('a' * 600)}")
print()
print("=== حمله بدون دفاع (اندازهٔ کوچک) ===")
for size in [18, 22]:
    value = "a" * size + "b"
    start = time.perf_counter()
    re.search(r"^(a+)+$", value)
    print(f"n={size} → {(time.perf_counter() - start) * 1000:.3f}ms")
print()
print("=== همان ورودی با سقف ===")
inputs = attack_inputs(2048)
for row in defense_report(re.compile(r"^(a+)+$"), inputs):
    reason = row["reason"] or "-"
    print(f"length={row['length']:4} blocked={row['blocked']!s:5} reason={reason}")
print(f"verdict → {verdict(defense_report(re.compile(r'^(a+)+$'), inputs))}")
print()
print("=== دفاع ساختاری ===")
for name, source in [("phone", r"^\d{3}-\d{4}$"), ("nested", r"^(a+)+$")]:
    print(f"{name:8} looks_risky={looks_risky(source)}")
print(f"safe_match(^[0-9]+$, '123') → {safe_match(re.compile(r'^\d+$'), '123')}")
