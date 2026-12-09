"""اعتبارسنج رمز عبور با lookahead."""

import re

RULES = [
    ("lower", re.compile(r"[a-z]")),
    ("upper", re.compile(r"[A-Z]")),
    ("digit", re.compile(r"\d")),
    ("symbol", re.compile(r"[^A-Za-z0-9]")),
    ("length", re.compile(r"^[\s\S]{8,}$")),
]

STRICT = re.compile(r"^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$")
STRICT_ANY = re.compile(r"^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])[\s\S]{8,}$")


def check_password(text):
    value = str(text or "")
    missing = [name for name, pattern in RULES if not pattern.search(value)]
    return {"ok": not missing, "missing": missing}


def validate_password(text):
    return STRICT_ANY.search(str(text or "")) is not None


def validate_password_strict(text):
    return STRICT.search(str(text or "")) is not None


def explain(text):
    result = check_password(text)
    return "ok" if result["ok"] else ",".join(result["missing"])
