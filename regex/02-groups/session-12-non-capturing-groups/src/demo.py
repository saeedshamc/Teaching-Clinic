"""خروجی واقعی جلسهٔ ۱۲."""

import json
import re

from patterns import CASES, groups, matches


def show(values):
    return json.dumps(values, ensure_ascii=False)


print("=== جلسهٔ ۱۲: گروه‌های non-capturing ===")
print(f"تعداد الگوها: {len(CASES)}")
print("")

for i, case in enumerate(CASES, 1):
    print(f"[{i}] {case['name']}")
    print(f"    الگو: {case['pattern']}")
    for text in case["positives"]:
        print(f"    ✓ {text!r} → {matches(case, text)} | گروه‌ها: {groups(case, text)!r}")
    for text in case["negatives"]:
        print(f"    ✗ {text!r} → {matches(case, text)}")
    print(f"    نکته: {case['note']}")
    print("")

print("=== تفاوت پرانتز شماره‌دار و (?:...) ===")
for label, pattern in [(r"(ab)+", r"(ab)+"), (r"(?:ab)+", r"(?:ab)+")]:
    m = re.search(pattern, "ababab")
    print(f"{label:<8} روی 'ababab' → گروه‌ها: {show(list(m.groups()))} | تعداد: {len(m.groups())}")

print("")
print("=== شماره‌گذاری: (?:...) شماره نمی‌گیرد ===")
for label, pattern in [
    (r"((\d{2})-(\d{2}))", r"^((\d{2})-(\d{2}))$"),
    (r"((?:\d{2})-(\d{2}))", r"^((?:\d{2})-(\d{2}))$"),
]:
    m = re.search(pattern, "12-34")
    print(f"{label:<22} روی '12-34' → {show(list(m.groups()))}")

print("")
print("=== مدت زمان: هر واحد یک گروه ===")
duration = re.compile(r"^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$")
for text in ["1h30m", "45s", "2h15m10s", ""]:
    m = duration.search(text)
    print(f"{text!r} → {show(list(m.groups()))} | شناخته‌شده: {m is not None}")
print("تله: رشتهٔ خالی هم match می‌شود، چون هر سه بخش اختیاری‌اند.")
