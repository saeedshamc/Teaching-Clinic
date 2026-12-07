"""پاسخ‌های کدمحور تمرین‌های جلسهٔ ۲."""

import re

DATE_PATTERN = r"\d\d\d\d-\d\d-\d\d"
DATE_PATTERN_PLUS = r"\d+-\d+-\d+"


def parse_version(text):
    return [int(n) for n in re.findall(r"\d+", str(text))][:3]


def version_at_least(current, minimum):
    a = parse_version(current)
    b = parse_version(minimum)
    for i in range(max(len(a), len(b))):
        x = a[i] if i < len(a) else 0
        y = b[i] if i < len(b) else 0
        if x != y:
            return x > y
    return True


def is_node_new_enough(version, minimum="18.0.0"):
    """پاسخ تمرین ۴."""
    if not parse_version(version):
        return {"ok": False, "reason": "نسخه قابل خواندن نیست"}
    if not version_at_least(version, minimum):
        return {"ok": False, "reason": f"حداقل {minimum} لازم است"}
    return {"ok": True, "reason": ""}


def check_environment(versions):
    """پاسخ تمرین ۸."""
    return [f"{tool} نصب نیست" for tool in ("node", "python", "git") if not versions.get(tool)]
