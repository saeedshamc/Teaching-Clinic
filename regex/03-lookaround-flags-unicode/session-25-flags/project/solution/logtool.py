"""ابزار فیلتر لاگ با flagها."""

import re


def text(value):
    return str(value or "")


def count_level(log, level):
    raw = text(level)
    if raw == "":
        return 0
    return len(re.findall(rf"^{re.escape(raw)}:", text(log), re.I | re.M))


def first_level_line(log, level):
    raw = text(level)
    if raw == "":
        return None
    m = re.search(rf"^{re.escape(raw)}:.*$", text(log), re.I | re.M)
    return m.group(0) if m else None


def has_message(log, needle):
    raw = text(needle).lower()
    if raw == "":
        return False
    return raw in text(log).lower()


def is_iso_date(value):
    return re.fullmatch(r"\d{4}-\d{2}-\d{2}", text(value)) is not None


def one_code_point(value):
    raw = text(value)
    return len(raw) == 1 and re.fullmatch(r".", raw) is not None


def count_lines(log):
    return len(re.findall(r"^.+$", text(log), re.M))
