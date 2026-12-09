"""پارسر مدت زمان با گروه‌های non-capturing."""

import json
import re

DURATION = re.compile(r"^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$")

UNIT_SECONDS = {"hours": 3600, "minutes": 60, "seconds": 1}


def parse_duration(value):
    raw = str(value).strip() if value is not None else ""
    # هر سه بخش اختیاری‌اند، پس '' هم match می‌شود؛ رد کردنش وظیفهٔ ماست.
    if raw == "":
        return None

    m = DURATION.search(raw)
    if m is None:
        return None

    hours, minutes, seconds = m.groups()
    return {
        "hours": int(hours or 0),
        "minutes": int(minutes or 0),
        "seconds": int(seconds or 0),
    }


def to_seconds(parts):
    return sum(parts.get(name, 0) * size for name, size in UNIT_SECONDS.items())


def format_seconds(total):
    hours, rest = divmod(total, 3600)
    minutes, seconds = divmod(rest, 60)

    out = ""
    if hours:
        out += f"{hours}h"
    if minutes:
        out += f"{minutes}m"
    if seconds or out == "":
        out += f"{seconds}s"
    return out


def sum_durations(items):
    total = 0
    failed = 0
    for item in items:
        parsed = parse_duration(item)
        if parsed is None:
            failed += 1
            continue
        total += to_seconds(parsed)
    return {"totalSeconds": total, "text": format_seconds(total), "failed": failed}


if __name__ == "__main__":
    print("=== تجزیهٔ مدت ===")
    for text in ["1h30m", "45s", ""]:
        parsed = parse_duration(text)
        if parsed is None:
            print(f"{json.dumps(text)} → null (رشتهٔ خالی با وجود match شدن رد می‌شود)")
        else:
            print(f"{json.dumps(text)} → {json.dumps(parsed, separators=(',', ':'))}")

    print("=== قالب‌بندی ===")
    for seconds in [5400, 3661, 0]:
        print(f"{seconds} → {json.dumps(format_seconds(seconds))}")

    print("=== جمع ===")
    for items in [["1h30m", "45s", "1h"], ["1h", "bad"]]:
        report = sum_durations(items)
        if report["failed"] == 0:
            print(f"{json.dumps(items)} → {report['totalSeconds']} ثانیه = {json.dumps(report['text'])} | نامعتبر: 0")
        else:
            print(f"{json.dumps(items)} → نامعتبر: {report['failed']}")
