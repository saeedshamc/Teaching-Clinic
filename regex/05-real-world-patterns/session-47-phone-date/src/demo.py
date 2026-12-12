"""نمایش جلسهٔ ۴۷."""

import re
from datetime import date

from phone_date import (
    extract_dates,
    iran_mobile_to_e164,
    is_real_date,
    is_valid_date,
    is_valid_iran_mobile,
    is_valid_phone,
    normalize_phone,
    to_iso,
)

phones = ["+1 (415) 555-2671", "00 98 912 345 6789", "123", "+0123456789"]
print("=== جلسهٔ ۴۷: تلفن و تاریخ ===")
for value in phones:
    print(f"{value:24} normalized={normalize_phone(value):16} valid={is_valid_phone(value)}")
print()
print(f"موبایل ایران '0912 345 6789' → {is_valid_iran_mobile('0912 345 6789')} , E.164 {iran_mobile_to_e164('0912 345 6789')}")
print(f"موبایل ایران '0912345678' → {is_valid_iran_mobile('0912345678')}")
print()
for value in ["2024-01-31", "2024-02-31", "2024-02-29", "2024-13-01"]:
    print(f"{value}  shape={is_valid_date(value)!s:5} real={is_real_date(value)!s:5} iso={to_iso(value)}")
print()
print(f"to_iso('31/01/2024') → {to_iso('31/01/2024')}")
print(f"extract_dates → {extract_dates('شروع 2024-01-31 و پایان 2024-02-29 است')}")
print()
print("=== مقایسه با datetime.date ===")
for value in ["2024-02-31", "2024-02-29"]:
    y, m, d = (int(part) for part in value.split("-"))
    try:
        print(f"date({y}, {m}, {d}) → {date(y, m, d).isoformat()}")
    except ValueError as err:
        print(f"date({y}, {m}, {d}) → ValueError: {err}")
print()
BACKSLASH = chr(92)
SHAPE = "^[0-9]{4}-[0-9]{2}-[0-9]{2}"
trailing = "2024-01-31" + chr(10)
print("=== مقایسهٔ $ و Z مطلق ===")
print(f"$: {trailing!r} → {bool(re.match(SHAPE + '$', trailing))}")
print(f"{BACKSLASH}Z: {trailing!r} → {bool(re.match(SHAPE + BACKSLASH + 'Z', trailing))}")
persian = chr(0x06F2) + chr(0x06F0) + chr(0x06F2) + chr(0x06F4)
print(f"ارقام فارسی با {BACKSLASH}d → {bool(re.match('^' + BACKSLASH + 'd{4}$', persian))}")
print(f"ارقام فارسی با [0-9] → {bool(re.match('^[0-9]{4}$', persian))}")
