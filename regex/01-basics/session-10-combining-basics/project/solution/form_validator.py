"""اعتبارسنج فرم ثبت‌نام با الگوهای ترکیبی جلسهٔ ۱۰."""

import re

RULES = {
    "username": (
        re.compile(r"^[a-zA-Z_][a-zA-Z0-9_]{2,15}$"),
        "نام کاربری باید ۳ تا ۱۶ کاراکتر و با حرف یا _ شروع شود",
    ),
    "mobile": (
        re.compile(r"^09\d{9}$"),
        "شمارهٔ موبایل باید با 09 شروع شود و ۱۱ رقم باشد",
    ),
    "postcode": (
        re.compile(r"^\d{5}-?\d{5}$"),
        "کد پستی باید ۱۰ رقم باشد (خط تیره اختیاری)",
    ),
    "plate": (
        re.compile(r"^\d{2}[A-Z]\d{3}-\d{2}$"),
        "پلاک باید به شکل 12A345-67 باشد",
    ),
    "invoice": (
        re.compile(r"^INV-\d{4}-\d{2}$"),
        "شمارهٔ فاکتور باید به شکل INV-YYYY-NN باشد",
    ),
}


def normalize(value):
    """فقط trim؛ هیچ اصلاح خودکاری انجام نمی‌شود."""
    if value is None:
        return ""
    return str(value).strip()


def validate_form(fields, order=None):
    """برمی‌گرداند: {"ok": bool, "errors": {field: message}, "checked": int}"""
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
