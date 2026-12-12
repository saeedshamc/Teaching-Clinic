"""جلسهٔ ۵۹: ابزار پاک‌سازی متن — از متن خام به متن آمادهٔ نمایش."""

import re

TAG_RE = re.compile(r"""</?[a-z][a-z0-9]*\b(?:[^<>"']|"[^"]*"|'[^']*')*>""", re.I)
CONTROL_RE = re.compile(r"[\u0000-\u0008\u000b\u000c\u000e-\u001f]")
DIACRITIC_RE = re.compile(r"[\u064b-\u0652]")
SPACE_RE = re.compile(r"[ \t\u00a0]+")
BLANK_LINES_RE = re.compile(r"\n{3,}")
SPACE_BEFORE_PUNCT_RE = re.compile(r"\s+([،؛,.!?؟:])")
MULTI_PUNCT_RE = re.compile(r"([،؛,.!?؟:])\1+")

EMAIL_RE = re.compile(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}")
URL_RE = re.compile(r"""https?://[^\s<>"']+""")
PHONE_RE = re.compile(r"(?:\+?[0-9]{1,3}[ -]?)?(?:\(?0?9[0-9]{2}\)?[ -]?[0-9]{3}[ -]?[0-9]{4}|[0-9]{8})")
DATE_RE = re.compile(r"\b[0-9]{4}-[0-9]{2}-[0-9]{2}\b")
HASHTAG_RE = re.compile(r"#([\w\u0600-\u06ff]{2,30})")
MENTION_RE = re.compile(r"@([a-z0-9_]{2,30})", re.I)
WORD_RE = re.compile(r"[\w\u200c]+")
SENTENCE_RE = re.compile(r"[^.!?؟\n]+[.!?؟]?")

ARABIC = {"ي": "ی", "ك": "ک", "ة": "ه", "٤": "۴", "٥": "۵", "٦": "۶"}


def text(value):
    return str(value or "")


def strip_tags(value):
    return TAG_RE.sub(" ", text(value))


def strip_diacritics(value):
    return DIACRITIC_RE.sub("", text(value))


def to_persian(value):
    return re.sub(r"[يكة٤٥٦]", lambda m: ARABIC.get(m.group(0), m.group(0)), text(value))


def normalize(value):
    return to_persian(strip_diacritics(CONTROL_RE.sub("", strip_tags(text(value)))))


def tidy(value):
    body = SPACE_RE.sub(" ", text(value))
    body = SPACE_BEFORE_PUNCT_RE.sub(r"\1", body)
    body = MULTI_PUNCT_RE.sub(r"\1", body)
    return BLANK_LINES_RE.sub("\n\n", body).strip()


def clean(value):
    return tidy(normalize(value))


def entities(value):
    raw = text(value)
    return {
        "emails": EMAIL_RE.findall(raw),
        "urls": URL_RE.findall(raw),
        "phones": PHONE_RE.findall(raw),
        "dates": DATE_RE.findall(raw),
        "hashtags": HASHTAG_RE.findall(raw),
        "mentions": [m.group(1).lower() for m in MENTION_RE.finditer(raw)],
    }


def words(value):
    return WORD_RE.findall(clean(value))


def sentences(value):
    return [part.strip() for part in SENTENCE_RE.findall(clean(value)) if part.strip()]


def stats(value):
    body = clean(value)
    return {
        "chars": len(body),
        "charsNoSpace": len(re.sub(r"\s", "", body)),
        "words": len(words(body)),
        "sentences": len(sentences(body)),
        "paragraphs": len([part for part in re.split(r"\n{2,}", body) if part]) if body else 0,
    }


def summary(value, count=2):
    return " ".join(sentences(value)[:count])


def report(value):
    numbers = stats(value)
    found = entities(value)
    return "\n".join(
        [
            f"نویسه: {numbers['chars']} (بدون فاصله: {numbers['charsNoSpace']})",
            f"واژه: {numbers['words']}، جمله: {numbers['sentences']}، بند: {numbers['paragraphs']}",
            f"ایمیل: {len(found['emails'])}، نشانی: {len(found['urls'])}، تلفن: {len(found['phones'])}، تاریخ: {len(found['dates'])}",
            f"هشتگ: {len(found['hashtags'])}، منشن: {len(found['mentions'])}",
        ]
    )
