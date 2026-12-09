"""اعتبارسنج فیلد با کمیت‌سنج possessive (Python 3.11+)."""

import json
import re
import sys

RULES = {
    "title": (re.compile(r'^"[^"]*+"$'), 'عنوان باید داخل "..." باشد'),
    "code": (re.compile(r"^\d++$"), "کد باید فقط رقم باشد"),
    "email": (re.compile(r"^\w++@\w++\.\w++$"), "ایمیل باید به شکل a@b.co باشد"),
}


def normalize(value):
    if value is None:
        return ""
    return str(value).strip()


def validate(fields, order=None):
    errors = {}
    checked = 0

    for name in order or list(RULES):
        if name not in RULES:
            raise KeyError(f"قاعده‌ای برای فیلد «{name}» تعریف نشده است")

        pattern, message = RULES[name]
        value = normalize(fields.get(name, ""))
        if value == "":
            errors[name] = "این فیلد خالی است"
            continue
        checked += 1
        if pattern.search(value) is None:
            errors[name] = message

    return {"ok": not errors, "errors": errors, "checked": checked}


def supports_possessive():
    return sys.version_info >= (3, 11)


if __name__ == "__main__":
    print("=== اعتبارسنجی ===")
    report = validate({"title": "abc", "code": "12a", "email": "a@b.co"})
    print(json.dumps(report, ensure_ascii=False, separators=(",", ":")))

    print("=== possessive برنمی‌گردد ===")
    possessive = re.search(r"^a*+a$", "aaa")
    greedy = re.search(r"^a*a$", "aaa")
    print(
        f'^a*+a$ روی "aaa" → {possessive.group(0) if possessive else None!r}'
        f" | ^a*a$ → {greedy.group(0) if greedy else None!r}"
    )

    print("=== پشتیبانی ===")
    print(f"supports_possessive: {supports_possessive()} (Python {sys.version_info.major}.{sys.version_info.minor})")
