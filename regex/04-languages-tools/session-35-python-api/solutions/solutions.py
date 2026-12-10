"""پاسخ تمرین‌های جلسهٔ ۳۵."""

import re


def text(value):
    return str(value or "")


def numbered(value):
    result, count = re.subn(r"\d+", "#", text(value))
    return {"text": result, "count": count}


def expand(value):
    return re.sub(r"(?P<word>[A-Za-z]+)", r"[\g<word>]", text(value), count=1)


def split_keep(value):
    return re.split(r"(\d+)", text(value))


def spans(value):
    return [[m.group(0), list(m.span())] for m in re.finditer(r"[A-Za-z]+", text(value))]


def parse_deadline(value):
    m = re.fullmatch(
        r"""
        (?P<year>\d{4})
        \s* - \s*
        (?P<month>\d{2})
        """,
        text(value),
        re.VERBOSE,
    )
    return m.groupdict() if m else None


def search_window(value, pos, endpos):
    m = re.compile(r"\d+").search(text(value), pos, endpos)
    return m.group(0) if m else None
