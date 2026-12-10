"""پاسخ تمرین‌های جلسهٔ ۴۵."""

import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "src"))

from email_tools import (  # noqa: E402
    EXTRACT,
    PATTERN,
    domain,
    extract,
    is_valid,
    local_part,
    mask,
    normalize,
)

LABEL = r"[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?"
DOMAIN = re.compile(rf"^(?:{LABEL}\.)+[A-Za-z]{{2,}}$")


def reject_reason(value):
    raw = str(value or "")
    if not raw:
        return "خالی"
    if raw.count("@") != 1:
        return "تعداد @"
    local, dmn = raw.split("@")
    if not re.fullmatch(r"[A-Za-z0-9._%+-]+", local):
        return "کاراکتر محلی"
    if not DOMAIN.fullmatch(dmn):
        return "دامنه"
    return None
