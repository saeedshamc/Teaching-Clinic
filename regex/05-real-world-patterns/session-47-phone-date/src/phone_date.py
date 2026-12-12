"""جلسهٔ ۴۷: تلفن و تاریخ — اعتبارسنجی شکل و مقایسه با تقویم واقعی."""

import re
from datetime import date

PHONE_RE = re.compile(r"^\+?[1-9]\d{7,14}\Z")
IR_MOBILE_RE = re.compile(r"^(?:\+98|0098|0)9\d{9}\Z")
ISO_DATE_RE = re.compile(r"^(?P<year>\d{4})-(?P<month>\d{2})-(?P<day>\d{2})\Z")
LOCAL_DATE_RE = re.compile(r"^(?P<day>\d{1,2})/(?P<month>\d{1,2})/(?P<year>\d{4})\Z")
DATE_IN_TEXT = re.compile(r"\b\d{4}-\d{2}-\d{2}\b")


def text(value):
    return str(value or "")


def normalize_phone(value):
    raw = re.sub(r"[\s()\-.]", "", text(value).strip())
    if raw.startswith("00"):
        raw = "+" + raw[2:]
    return raw


def is_valid_phone(value):
    return PHONE_RE.match(normalize_phone(value)) is not None


def is_valid_iran_mobile(value):
    return IR_MOBILE_RE.match(normalize_phone(value)) is not None


def iran_mobile_to_e164(value):
    raw = normalize_phone(value)
    if not IR_MOBILE_RE.match(raw):
        return None
    return "+98" + raw[-10:]


def parse_date(value):
    raw = text(value).strip()
    m = ISO_DATE_RE.match(raw) or LOCAL_DATE_RE.match(raw)
    if not m:
        return None
    groups = m.groupdict()
    return {
        "year": int(groups["year"]),
        "month": int(groups["month"]),
        "day": int(groups["day"]),
    }


def is_valid_date(value):
    p = parse_date(value)
    if not p:
        return False
    return 1 <= p["month"] <= 12 and 1 <= p["day"] <= 31


def is_real_date(value):
    p = parse_date(value)
    if not p:
        return False
    try:
        date(p["year"], p["month"], p["day"])
    except ValueError:
        return False
    return True


def to_iso(value):
    if not is_real_date(value):
        return None
    p = parse_date(value)
    return f"{p['year']:04d}-{p['month']:02d}-{p['day']:02d}"


def extract_dates(value):
    return DATE_IN_TEXT.findall(text(value))
