"""پاسخ پروژهٔ جلسهٔ ۴: ابزار بررسی کلاس کاراکتر."""

import re

CLASSES = {
    "digit": "[0-9]",
    "lower": "[a-z]",
    "upper": "[A-Z]",
    "letter": "[A-Za-z]",
    "vowel": "[aeiouAEIOU]",
    "hex": "[0-9a-fA-F]",
    "word": "[A-Za-z0-9_]",
    "space": "[ \t\n\r]",
}

LABELS = {
    "digit": "ارقام",
    "lower": "حروف کوچک",
    "upper": "حروف بزرگ",
    "letter": "حروف",
    "vowel": "مصوت",
    "hex": "هگز",
    "word": "واژه",
    "space": "فاصله",
}

_ANCHORED = {name: re.compile(f"^{source}$") for name, source in CLASSES.items()}


def class_of(ch):
    if len(ch) != 1:
        raise ValueError("فقط یک کاراکتر مجاز است")
    return [name for name, pattern in _ANCHORED.items() if pattern.search(ch)]


def classify(text):
    counts = {name: 0 for name in CLASSES}
    other = 0
    for ch in text:
        names = class_of(ch)
        if not names:
            other += 1
            continue
        for name in names:
            counts[name] += 1
    return {"counts": counts, "other": other}


def format_report(text):
    result = classify(text)
    order = ["digit", "lower", "upper", "letter", "vowel", "hex", "word", "space"]
    parts = " | ".join(f"{LABELS[k]}: {result['counts'][k]}" for k in order)
    return f"متن: {text}\n{parts} | غیرکلاس‌ها: {result['other']}"


if __name__ == "__main__":
    print(format_report("Hello 123 #tag! سلام"))
    print()
    for ch in ["H", "1", "#", "پ", " "]:
        names = class_of(ch)
        print(f"{ch} → {'، '.join(names) if names else 'هیچ‌کدام'}")
