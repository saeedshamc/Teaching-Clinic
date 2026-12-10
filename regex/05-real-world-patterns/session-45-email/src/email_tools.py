"""جلسهٔ ۴۵: ایمیل — الگوی عملی، نه RFC کامل.

نام فایل email_tools است تا با بستهٔ استاندارد email تداخل نکند.
"""

import re

LABEL = r"[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?"
PATTERN = re.compile(rf"^[A-Za-z0-9._%+-]+@(?:{LABEL}\.)+[A-Za-z]{{2,}}$")
EXTRACT = re.compile(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}")


def text(value):
    return str(value or "")


def is_valid(value):
    return PATTERN.fullmatch(text(value)) is not None


def extract(value):
    return EXTRACT.findall(text(value))


def local_part(value):
    m = re.match(r"^([^@]+)@", text(value))
    return m.group(1) if m else None


def domain(value):
    m = re.search(r"@([^@]+)$", text(value))
    return m.group(1).lower() if m else None


def mask(value):
    raw = text(value)
    m = re.fullmatch(r"([^@]+)@([^@]+)", raw)
    if not m:
        return raw
    local = m.group(1)
    hidden = "*" * len(local) if len(local) <= 2 else f"{local[0]}***"
    return f"{hidden}@{m.group(2)}"


def is_upper_domain(value):
    raw = text(value)
    if "@" not in raw:
        return False
    return any(ch.isupper() for ch in raw.rsplit("@", 1)[1])


def normalize(value):
    raw = text(value).strip()
    if "@" not in raw:
        return raw
    local, dmn = raw.rsplit("@", 1)
    return f"{local}@{dmn.lower()}"
