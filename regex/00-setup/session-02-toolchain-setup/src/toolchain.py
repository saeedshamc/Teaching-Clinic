"""ابزارهای مشترک جلسهٔ ۲: خواندن نسخه، مقایسه و ساخت گزارش محیط."""

import re

FIRST_PATTERN = r"\d\d\d\d-\d\d-\d\d"

MINIMUMS = {"node": "18.0.0", "python": "3.8.0", "git": "2.30.0"}


def parse_version(text):
    """نسخه‌ای مثل «v24.20.0» یا «git version 2.47.1» را به لیست عدد می‌شکند."""
    return [int(n) for n in re.findall(r"\d+", str(text))][:3]


def version_at_least(current, minimum):
    """آیا نسخهٔ فعلی از حداقل لازم پایین‌تر نیست؟"""
    a = parse_version(current)
    b = parse_version(minimum)
    length = max(len(a), len(b))
    for i in range(length):
        x = a[i] if i < len(a) else 0
        y = b[i] if i < len(b) else 0
        if x > y:
            return True
        if x < y:
            return False
    return True


def build_report(versions, minimums=None):
    """گزارش خوانا از وضعیت ابزارها."""
    minimums = minimums or MINIMUMS
    lines = ["=== بررسی محیط ==="]
    failed = 0
    for tool in ("node", "python", "git"):
        raw = versions.get(tool)
        if not raw:
            lines.append(f"{tool}: نصب نشده یا در PATH نیست ✗")
            failed += 1
            continue
        ok = version_at_least(raw, minimums[tool])
        if not ok:
            failed += 1
        lines.append(f"{tool}: {raw} {'✓' if ok else f'✗ (حداقل {minimums[tool]} لازم است)'}")
    lines.append("همه‌چیز آماده است." if failed == 0 else f"{failed} مورد نیاز به رسیدگی دارد.")
    return "\n".join(lines), failed
