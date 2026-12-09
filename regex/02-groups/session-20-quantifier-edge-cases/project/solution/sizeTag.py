"""خواندن و نوشتن برچسب حجم."""

import math
import re

SIZE = re.compile(r"^(\d+)(?:\.(\d{0,2}))?([KMG]?B)$")
UNIT = re.compile(r"^[KMG]?B$")


def normalize(text):
    return str(text or "").strip().upper()


def parse_size(text):
    m = SIZE.search(normalize(text))
    if not m:
        return None
    frac = m.group(2) or ""
    amount = float(f"{m.group(1)}.{frac}") if frac else float(m.group(1))
    return {"amount": amount, "unit": m.group(3)}


def format_size(size):
    if not isinstance(size, dict):
        return None
    amount = size.get("amount")
    unit = size.get("unit")
    if not isinstance(amount, (int, float)) or isinstance(amount, bool):
        return None
    if not math.isfinite(amount) or amount < 0:
        return None
    if not isinstance(unit, str) or not UNIT.search(unit):
        return None
    rounded = math.floor(amount * 100 + 0.5) / 100
    text = str(int(rounded)) if rounded == int(rounded) else str(rounded)
    return f"{text}{unit}"


def is_valid_size(text):
    return parse_size(text) is not None
