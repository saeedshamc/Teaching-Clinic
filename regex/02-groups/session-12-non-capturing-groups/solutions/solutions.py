"""پاسخ تمرین‌های جلسهٔ ۱۲."""

import re

DURATION = re.compile(r"^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$")


def shape_only_date(value):
    return re.search(r"^\d{4}(?:-\d{2}){2}$", value.strip() if value else "") is not None


def parse_duration(value):
    raw = str(value).strip() if value is not None else ""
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


def format_duration(hours=0, minutes=0, seconds=0):
    out = ""
    if hours:
        out += f"{hours}h"
    if minutes:
        out += f"{minutes}m"
    if seconds or out == "":
        out += f"{seconds}s"
    return out
