"""پاسخ تمرین‌های جلسهٔ ۴۹."""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "src"))

from password import (  # noqa: E402
    has_repeats,
    has_space,
    is_valid,
    mask,
    missing_rules,
    score,
)

MESSAGES = {
    "length": "طول باید ۸ تا ۶۴ نویسه باشد",
    "lower": "حداقل یک حرف کوچک لازم است",
    "upper": "حداقل یک حرف بزرگ لازم است",
    "digit": "حداقل یک رقم لازم است",
    "symbol": "حداقل یک نویسهٔ غیرحرفی لازم است",
    "noSpace": "فاصله مجاز نیست",
}


def rate(value):
    if len(str(value)) < 8:
        return "invalid"
    points = score(value)
    if points <= 2:
        return "weak"
    if points == 3:
        return "fair"
    if points == 4:
        return "good"
    return "strong"


def report(value):
    missing = missing_rules(value)
    return {
        "valid": not missing,
        "score": score(value),
        "rating": rate(value),
        "missing": missing,
        "messages": [MESSAGES[name] for name in missing],
        "repeats": has_repeats(value),
        "spaces": has_space(value),
        "masked": mask(value),
    }


def dedupe_passwords(values):
    return list(dict.fromkeys(str(value) for value in values))
