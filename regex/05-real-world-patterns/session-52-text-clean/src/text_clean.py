"""جلسهٔ ۵۲: استخراج و پاک‌سازی متن — HTML، فاصله، اعراب و ارقام فارسی."""

import re

TAG_RE = re.compile(r"<[^>]+>")
SAFE_TAG_RE = re.compile(r'''</?[a-z][a-z0-9]*\b(?:[^<>"']|"[^"]*"|'[^']*')*>''', re.I)
SPACE_RE = re.compile(r"[ \t\u00a0]+")
NEWLINE_RE = re.compile(r"\n{3,}")
DIACRITIC_RE = re.compile(r"[\u064b-\u0652]")
CONTROL_RE = re.compile(r"[\u0000-\u0008\u000b\u000c\u000e-\u001f]")
LATIN_DIGIT_RE = re.compile(r"[0-9]+")
PERSIAN_DIGIT_RE = re.compile(r"[\u06f0-\u06f9]+")
MENTION_RE = re.compile(r"@([a-z0-9_]{2,30})", re.I)
HASHTAG_RE = re.compile(r"#([\w\u0600-\u06ff]{2,30})")
AT_RE = re.compile(r"\s+([،؛,.!?])")
ARABIC_TO_PERSIAN = {"ي": "ی", "ك": "ک", "ة": "ه", "٤": "۴", "٥": "۵", "٦": "۶"}


def text(value):
    return str(value or "")


def strip_tags(value):
    return SAFE_TAG_RE.sub(" ", text(value))


def strip_all_tags(value):
    return TAG_RE.sub(" ", text(value))


def collapse_spaces(value):
    return NEWLINE_RE.sub("\n\n", SPACE_RE.sub(" ", text(value))).strip()


def strip_diacritics(value):
    return DIACRITIC_RE.sub("", text(value))


def strip_controls(value):
    return CONTROL_RE.sub("", text(value))


def to_persian_chars(value):
    return re.sub(r"[يكة٤٥٦]", lambda m: ARABIC_TO_PERSIAN.get(m.group(0), m.group(0)), text(value))


def persian_to_latin(value):
    return re.sub(r"[\u06f0-\u06f9]", lambda m: str(ord(m.group(0)) - 0x06F0), text(value))


def latin_to_persian(value):
    return re.sub(r"[0-9]", lambda m: chr(0x06F0 + int(m.group(0))), text(value))


def extract_digits(value):
    return LATIN_DIGIT_RE.findall(text(value))


def extract_persian_digits(value):
    return PERSIAN_DIGIT_RE.findall(text(value))


def mentions(value):
    return [m.group(1).lower() for m in MENTION_RE.finditer(text(value))]


def hashtags(value):
    return [m.group(1) for m in HASHTAG_RE.finditer(text(value))]


def fix_punctuation(value):
    return AT_RE.sub(r"\1", text(value))


def clean(value):
    return fix_punctuation(
        collapse_spaces(strip_diacritics(strip_controls(strip_tags(strip_all_tags(value)))))
    )
