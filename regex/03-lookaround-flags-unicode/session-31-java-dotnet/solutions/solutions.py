"""پاسخ تمرین‌های جلسهٔ ۳۱."""

import re


def text(value):
    return str(value or "")


def parse_date(value):
    m = re.fullmatch(r"(?P<year>\d{4})-(?P<month>\d{2})-(?P<day>\d{2})", text(value))
    return m.groupdict() if m else None


def is_point(value):
    return re.fullmatch(r"3\.14", text(value)) is not None


def strip_comment(value):
    return re.sub(r"#.*$", "", text(value), flags=re.M)


def parse_props(value):
    return [
        {"key": m.group("key"), "value": m.group("value").strip()}
        for m in re.finditer(r"^(?P<key>\w+)=(?P<value>.*)$", text(value), re.M)
    ]


def dollar_amounts(value):
    return re.findall(r"(?<=\$)\d+", text(value))


def is_letters(value):
    return re.fullmatch(r"[^\W\d_]+", text(value)) is not None


def same_ignore_case(a, b):
    return re.fullmatch(rf"(?i:{re.escape(text(a))})", text(b)) is not None


def tag_name(value):
    m = re.search(r"^<(?P<name>[a-zA-Z][\w-]*)", text(value))
    return m.group("name") if m else None
