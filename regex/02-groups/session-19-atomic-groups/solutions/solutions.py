"""پاسخ تمرین‌های جلسهٔ ۱۹."""

import re


def _text(value):
    return str(value) if value is not None else ""


def atomic_alternation(value):
    return re.search(r"^(?>a|ab)c$", _text(value)) is not None


def plain_alternation(value):
    return re.search(r"^(?:a|ab)c$", _text(value)) is not None


def atomic_quoted(value):
    return re.search(r'^"(?>[^"]*)"$', _text(value)) is not None


def atomic_email(value):
    return re.search(r"^(?>\w+)@(?>\w+)\.(?>\w+)$", _text(value).strip()) is not None


def email_groups(value):
    m = re.search(r"^(?P<user>\w+)@(?P<domain>\w+)\.(?P<tld>\w+)$", _text(value).strip())
    return m.groupdict() if m else None


def supports_atomic():
    try:
        re.compile(r"(?>a)")
        return True
    except re.error:
        return False
