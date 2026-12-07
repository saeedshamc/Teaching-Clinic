"""پاسخ پروژهٔ جلسهٔ ۷: جستجوی کلمهٔ مستقل."""

import re
from pathlib import Path


def find_whole_word(text, term):
    if term == "":
        return {"supported": True, "hits": [], "reason": ""}
    pattern = re.compile(rf"\b{re.escape(term)}\b")
    hits = [
        {"index": m.start(), "line": text.count("\n", 0, m.start()) + 1}
        for m in pattern.finditer(text)
    ]
    return {"supported": True, "hits": hits, "reason": ""}


def highlight(text, term):
    if term == "":
        return text
    return re.sub(rf"\b{re.escape(term)}\b", lambda m: f"[{m.group(0)}]", text)


def format_report(text, term):
    result = find_whole_word(text, term)
    lines = [f"=== جستجوی کلمهٔ مستقل: {term} ===", f"تعداد: {result['hits'].__len__()}"]
    shown = text.split("\n")
    for line in dict.fromkeys(hit["line"] for hit in result["hits"]):
        lines.append(f"خط {line}: {highlight(shown[line - 1], term)}")
    lines.append("هشدار: " + ("رخدادی پیدا نشد" if not result["hits"] else "هیچ"))
    return "\n".join(lines)


if __name__ == "__main__":
    import sys

    term = sys.argv[1] if len(sys.argv) > 1 else "cat"
    sample = (Path(__file__).parent / "sample.txt").read_text(encoding="utf-8")
    print(format_report(sample, term))
