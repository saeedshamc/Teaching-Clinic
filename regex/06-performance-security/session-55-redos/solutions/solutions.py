"""پاسخ تمرین‌های جلسهٔ ۵۵."""

import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "src"))

from redos import MAX_INPUT, guard_input, looks_risky, safe_match  # noqa: E402

FIELDS = {
    "email": {"pattern": re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]{2,}$"), "maxLength": 254},
    "username": {"pattern": re.compile(r"^[a-z0-9_]{3,20}$", re.I), "maxLength": 20},
    "phone": {"pattern": re.compile(r"^\+?[0-9]{8,15}$"), "maxLength": 16},
}


def validate_field(name, value):
    field = FIELDS.get(name)
    if not field:
        return {"valid": False, "reason": "unknown-field"}
    check = guard_input(value, field["maxLength"])
    if not check["allowed"]:
        return {"valid": False, "reason": check["reason"]}
    result = safe_match(field["pattern"], value, limit=field["maxLength"])
    if result["reason"]:
        return {"valid": False, "reason": result["reason"]}
    return {"valid": result["matched"], "reason": "" if result["matched"] else "format"}


def validate_form(values):
    return {name: validate_field(name, value) for name, value in values.items()}


def form_ok(values):
    return all(field["valid"] for field in validate_form(values).values())


def audit(sources):
    return [{"source": source, "risky": looks_risky(source), "length": len(str(source))} for source in sources]


def blocked_count(results):
    return sum(1 for result in results if result.get("blocked") or result.get("reason"))
