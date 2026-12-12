"""پاسخ تمرین‌های جلسهٔ ۴۷."""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "src"))

from phone_date import (  # noqa: E402
    is_real_date,
    is_valid_date,
    is_valid_phone,
    normalize_phone,
    parse_date,
    to_iso,
)


# تاریخ پیش از تلفن سنجیده می‌شود: `2024-01-31` پس از حذف خط تیره ۸ رقم می‌شود و
# وگرنه شمارهٔ تلفن به نظر می‌رسد.
def kind(value):
    if is_valid_date(value):
        return "date"
    if is_valid_phone(value):
        return "phone"
    return "unknown"


def clean_phones(values):
    out = []
    for value in values:
        raw = normalize_phone(value)
        if is_valid_phone(raw) and raw not in out:
            out.append(raw)
    return out


def clean_dates(values):
    out = []
    for value in values:
        iso = to_iso(value)
        if iso and iso not in out:
            out.append(iso)
    return out


def season(value):
    p = parse_date(value)
    if not p or not is_real_date(value):
        return None
    return (p["month"] - 1) // 3 + 1
