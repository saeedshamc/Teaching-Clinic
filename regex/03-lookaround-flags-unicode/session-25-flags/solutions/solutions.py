"""پاسخ تمرین‌های جلسهٔ ۲۵."""

import re


def first_match(pattern, flags, text):
    m = re.search(pattern, str(text or ""), flags)
    return m.group(0) if m else None


def is_hex_color(text):
    return re.fullmatch(r"#?[0-9a-f]{6}", str(text or ""), re.I) is not None


def line_count(text):
    return len(re.findall(r"^\w+$", str(text or ""), re.M))


def has_dot_all(text):
    return re.search(r"^a.+b$", str(text or ""), re.S) is not None


ISO_DATE = re.compile(
    r"""^\d{4}   # سال
-\d{2}        # ماه
-\d{2}$       # روز""",
    re.X,
)


def is_iso_date(text):
    return ISO_DATE.match(str(text or "")) is not None


def is_one_code_point(text):
    value = str(text or "")
    return len(value) == 1 and re.fullmatch(r".", value) is not None


def same_ignore_case(a, b):
    return re.fullmatch(re.escape(str(a or "")), str(b or ""), re.I) is not None


def first_line_word(text):
    m = re.search(r"^[^\w\n]*(\w+)", str(text or ""), re.M)
    return m.group(1) if m else None


def has_word_ignore_case(text, word):
    return (
        re.search(
            rf"(?<!\w){re.escape(str(word or ''))}(?!\w)",
            str(text or ""),
            re.I,
        )
        is not None
    )
