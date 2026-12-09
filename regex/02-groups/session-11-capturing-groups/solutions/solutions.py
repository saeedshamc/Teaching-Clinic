"""پاسخ تمرین‌های جلسهٔ ۱۱."""

import re

ISO = re.compile(r"^(\d{4})-(\d{2})-(\d{2})$")


def _text(value):
    return str(value).strip() if value is not None else ""


def parse_date(value):
    m = ISO.search(_text(value))
    if m is None:
        return None
    return {"year": m.group(1), "month": m.group(2), "day": m.group(3)}


def to_dmy(value):
    """در Python جایگزینی با \\g<1> است، نه $1."""
    return ISO.sub(r"\g<3>/\g<2>/\g<1>", _text(value))


def parse_host_port(value):
    m = re.search(r"^([a-z0-9.-]+):(\d{2,5})$", _text(value))
    return {"host": m.group(1), "port": int(m.group(2))} if m else None


def parse_price(value):
    m = re.search(r"^(\d+)\.(\d{2})$", _text(value))
    return float(f"{m.group(1)}.{m.group(2)}") if m else None


def optional_part(value):
    """گروه اختیاری None است، نه رشتهٔ خالی."""
    m = re.search(r"^(\d{3})-?(\d{3})?$", _text(value))
    if m is None:
        return None
    return {"first": m.group(1), "second": m.group(2)}
