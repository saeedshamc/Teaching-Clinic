"""پروژهٔ ۱۱: نرمال‌سازی رقم فارسی/عربی و تاریخ به قالب ISO."""

import datetime
import re

PERSIAN_ZERO = 0x06F0
ARABIC_ZERO = 0x0660

MONTHS = {
    "jan": 1, "january": 1,
    "feb": 2, "february": 2,
    "mar": 3, "march": 3,
    "apr": 4, "april": 4,
    "may": 5,
    "jun": 6, "june": 6,
    "jul": 7, "july": 7,
    "aug": 8, "august": 8,
    "sep": 9, "sept": 9, "september": 9,
    "oct": 10, "october": 10,
    "nov": 11, "november": 11,
    "dec": 12, "december": 12,
}

DIGITS = re.compile(r"[\u06F0-\u06F9\u0660-\u0669]")


def normalize_digits(text):
    def repl(match):
        code = ord(match.group(0))
        return str(code - PERSIAN_ZERO if code >= PERSIAN_ZERO else code - ARABIC_ZERO)

    return DIGITS.sub(repl, str(text))


def build(year, month, day):
    if not (1000 <= year <= 9999 and 1 <= month <= 12 and 1 <= day <= 31):
        return None
    try:
        datetime.date(year, month, day)
    except ValueError:
        return None
    return f"{year:04d}-{month:02d}-{day:02d}"


def normalize_date(text):
    clean = normalize_digits(str(text).strip())

    match = re.match(r"^([0-9]{4})[/.\-]([0-9]{1,2})[/.\-]([0-9]{1,2})$", clean)
    if match:
        return build(int(match.group(1)), int(match.group(2)), int(match.group(3)))

    match = re.match(r"^([0-9]{1,2})\s+([A-Za-z]{3,9})\.?,?\s+([0-9]{4})$", clean)
    if match:
        month = MONTHS.get(match.group(2).lower())
        return build(int(match.group(3)), month, int(match.group(1))) if month else None

    match = re.match(r"^([A-Za-z]{3,9})\.?\s+([0-9]{1,2}),?\s+([0-9]{4})$", clean)
    if match:
        month = MONTHS.get(match.group(1).lower())
        return build(int(match.group(3)), month, int(match.group(2))) if month else None

    match = re.match(r"^([0-9]{4})([0-9]{2})([0-9]{2})$", clean)
    if match:
        return build(int(match.group(1)), int(match.group(2)), int(match.group(3)))

    return None


if __name__ == "__main__":
    samples = [
        "۱۴۰۳/۰۲/۱۵",
        "٢٠٢٤-٥-٣",
        "2024.7.9",
        "5 May 2024",
        "May 5, 2024",
        "Sept 1, 2024",
        "20240229",
        "2023-02-29",
        "31 Apr 2024",
        "hello",
    ]
    for sample in samples:
        iso = normalize_date(sample)
        print(f"{sample} \u2192 {iso if iso is not None else 'null'}")
