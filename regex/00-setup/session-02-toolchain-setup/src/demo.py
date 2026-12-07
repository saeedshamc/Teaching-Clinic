"""اجرای نمونهٔ جلسهٔ ۲."""

import re
import sys

from toolchain import FIRST_PATTERN, build_report

versions = {
    "node": sys.argv[1] if len(sys.argv) > 1 else "v24.20.0",
    "python": ".".join(str(p) for p in sys.version_info[:3]),
    "git": sys.argv[2] if len(sys.argv) > 2 else "git version 2.47.1",
}

text, failed = build_report(versions)
print(text)
print(f"کد خروج پیشنهادی: {0 if failed == 0 else 1}")
print()
print("=== اولین الگو ===")
sample = "جلسهٔ اول در 2026-12-07 برگزار شد."
print(f"متن: {sample}")
print(f"الگو: {FIRST_PATTERN}")
print(f"match: {re.search(FIRST_PATTERN, sample).group(0)!r}")
