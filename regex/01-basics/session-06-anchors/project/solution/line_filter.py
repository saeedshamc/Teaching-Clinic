"""پاسخ پروژهٔ جلسهٔ ۶: تحلیل خطی لاگ."""

import re
from pathlib import Path

STARTS_WITH_GET = re.compile(r"^GET ")
ENDS_WITH_200 = re.compile(r"200$")
BLANK_LINE = re.compile(r"^$")


def lines_matching(lines, pattern):
    return [i for i, line in enumerate(lines, start=1) if pattern.search(line)]


def analyze(text):
    lines = text.rstrip("\n").split("\n")
    return {
        "total": len(lines),
        "getLines": lines_matching(lines, STARTS_WITH_GET),
        "okLines": lines_matching(lines, ENDS_WITH_200),
        "blankLines": lines_matching(lines, BLANK_LINE),
    }


def format_report(result):
    def listing(numbers):
        return "هیچ" if not numbers else "، ".join(f"خط {n}" for n in numbers)

    return "\n".join(
        [
            "=== تحلیل خطی ===",
            f"خطوط کل: {result['total']}",
            f"GET: {listing(result['getLines'])}",
            f"پایان با 200: {listing(result['okLines'])}",
            f"خطوط خالی: {listing(result['blankLines'])}",
        ]
    )


if __name__ == "__main__":
    sample = (Path(__file__).parent / "sample.txt").read_text(encoding="utf-8")
    print(format_report(analyze(sample)))
