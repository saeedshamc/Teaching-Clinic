"""پاسخ پروژهٔ جلسهٔ ۵: بازرسی کلاس‌های کوتاه."""

import re
import unicodedata

ANCHORED = {
    "digit": re.compile(r"^\d$"),
    "word": re.compile(r"^\w$"),
    "space": re.compile(r"^\s$"),
}


def classify(text):
    counts = {"digit": 0, "word": 0, "space": 0, "other": 0}
    for ch in text:
        matched = False
        for key, pattern in ANCHORED.items():
            if pattern.search(ch):
                counts[key] += 1
                matched = True
        if not matched:
            counts["other"] += 1
    return counts


def hazards(text):
    out = []
    for ch in dict.fromkeys(text):
        category = unicodedata.category(ch)
        if category == "Nd" and not re.fullmatch(r"[0-9]", ch):
            out.append(f"{ch}: رقم یونیکد است؛ در Python \\d هست، در JS \\d نیست")
        elif category.startswith("L") and not re.fullmatch(r"[A-Za-z]", ch):
            out.append(f"{ch}: حرف غیراسکی است؛ در Python \\w هست، در JS \\w نیست")
    return out


def format_report(text):
    counts = classify(text)
    rows = hazards(text)
    lines = [
        "=== بازرسی کلاس‌های کوتاه ===",
        f"متن: {text}",
        (
            f"ارقام (\\d): {counts['digit']} | واژه (\\w): {counts['word']} | "
            f"فاصله (\\s): {counts['space']} | سایر: {counts['other']}"
        ),
    ]
    if not rows:
        lines.append("خطرها: هیچ (متن کاملاً اسکی است)")
    else:
        lines.append("خطرها:")
        lines.extend(f"  {row}" for row in rows)
    return "\n".join(lines)


if __name__ == "__main__":
    print(format_report("a1 ب ۱ 2"))
