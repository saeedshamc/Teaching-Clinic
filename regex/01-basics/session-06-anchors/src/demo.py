"""اجرای نمونه‌های جلسهٔ ۶."""

import re

from patterns import CASES, anchors_demo, matches

print("=== جلسهٔ ۶: لنگرها ===")
print(f"تعداد الگوها: {len(CASES)}")
print()

for i, case in enumerate(CASES, start=1):
    flags = case["flags"]
    extra = " (flags: MULTILINE)" if flags & re.MULTILINE else ""
    print(f"[{i}] {case['name']}")
    print(f"    الگو: {case['pattern']}{extra}")
    for text in case["positives"]:
        print(f"    ✓ {text!r} → {matches(case, text)}")
    for text in case["negatives"]:
        print(f"    ✗ {text!r} → {matches(case, text)}")
    print(f"    نکته: {case['note']}")
    print()

print("=== دام خط جدید پایانی ===")
for sample in ["end", "end\n", "end\nmore"]:
    print(
        f"{sample!r}: /end$/ → {bool(re.search(r'end$', sample))} | "
        f"/^end$/ → {bool(re.search(r'^end$', sample))} | "
        f"/end\\Z/ → {bool(re.search(r'end\Z', sample))}"
    )

print()
print("=== لنگرهای اختصاصی Python ===")
print(r"\A\d+ روی '123'  →", anchors_demo("123")["A"])
print(r"\d+\Z روی '123' →", anchors_demo("123")["Z"])
print(r"\d+\Z روی '123\n' →", anchors_demo("123\n")["Z"])
