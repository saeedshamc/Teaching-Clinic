"""پاسخ پروژهٔ جلسهٔ ۲: اسکریپت بررسی محیط."""

import re
import subprocess
import sys

MINIMUMS = {"node": "18.0.0", "python": "3.8.0", "git": "2.30.0"}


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


def read_command(args):
    try:
        result = subprocess.run(
            args, capture_output=True, text=True, timeout=5, check=False
        )
    except (OSError, subprocess.SubprocessError):
        return None
    output = (result.stdout or result.stderr).strip()
    return output or None


def collect_versions():
    return {
        "node": read_command(["node", "--version"]),
        "python": read_command(["py", "-3", "--version"]) or read_command(["python", "--version"]),
        "git": read_command(["git", "--version"]),
    }


def build_report(versions):
    lines = ["=== بررسی محیط ==="]
    failed = 0
    for tool, minimum in MINIMUMS.items():
        raw = versions.get(tool)
        if not raw:
            lines.append(f"{tool}: نصب نشده یا در PATH نیست ✗")
            failed += 1
            continue
        ok = version_at_least(raw, minimum)
        if not ok:
            failed += 1
        lines.append(f"{tool}: {raw} {'✓' if ok else f'✗ (حداقل {minimum})'}")
    lines.append("همه‌چیز آماده است." if failed == 0 else f"{failed} مورد نیاز به رسیدگی دارد.")
    return "\n".join(lines), failed


if __name__ == "__main__":
    text, failed = build_report(collect_versions())
    print(text)
    sys.exit(0 if failed == 0 else 1)
