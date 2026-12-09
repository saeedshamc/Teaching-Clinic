"""پاسخ تمرین‌های جلسهٔ ۲۱."""

import re


def trim_text(text):
    return re.sub(r"^\s+|\s+$", "", str(text or ""))


def split_csv(text):
    return re.split(r"\s*,\s*", str(text or ""))


def parse_key_value(text):
    m = re.search(r"^([A-Za-z_]\w*)\s*=\s*(.*)$", trim_text(text))
    if not m:
        return None
    return {"key": m.group(1), "value": re.sub(r"\s+$", "", m.group(2))}


def find_quoted(text):
    return [s[1:-1] for s in re.findall(r'"[^"]*"', str(text or ""))]


def strip_comments(text):
    lines = re.split(r"\r?\n", str(text or ""))
    cleaned = [re.sub(r"\s*#.*$", "", line) for line in lines]
    cleaned = [re.sub(r"\s+$", "", line) for line in cleaned]
    return [line for line in cleaned if line != ""]


def remove_blank_lines(text):
    return [line for line in re.split(r"\r?\n", str(text or "")) if not re.search(r"^\s*$", line)]


def count_words(text):
    return len(re.findall(r"\b\w+\b", str(text or "")))


def first_bold_content(text):
    m = re.search(r"<b>([^<]*)</b>", str(text or ""))
    return m.group(1) if m else None
