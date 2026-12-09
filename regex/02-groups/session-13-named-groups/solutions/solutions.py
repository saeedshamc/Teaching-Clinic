"""پاسخ تمرین‌های جلسهٔ ۱۳."""

import re

DATE = re.compile(r"^(?P<year>\d{4})-(?P<month>\d{2})-(?P<day>\d{2})$")
PHONE = re.compile(r"^(?P<phone>\d{11})(?: ext (?P<ext>\d{1,4}))?$")


def _text(value):
    return str(value).strip() if value is not None else ""


def date_parts(value):
    m = DATE.search(_text(value))
    return m.groupdict() if m else None


def to_dmy(value):
    parts = date_parts(value)
    if parts is None:
        return None
    return f"{parts['day']}/{parts['month']}/{parts['year']}"


def phone_parts(value):
    m = PHONE.search(_text(value))
    if m is None:
        return None
    return {"phone": m.group("phone"), "ext": m.group("ext")}


def drop_empty(groups):
    """None را حذف می‌کند تا خروجی برای JSON و نمایش تمیز باشد."""
    return {key: value for key, value in groups.items() if value is not None}
