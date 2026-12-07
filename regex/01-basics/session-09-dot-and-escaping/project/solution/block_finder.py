"""پاسخ پروژهٔ جلسهٔ ۹: یابندهٔ بلوک متنی."""

import re
from pathlib import Path

SPECIAL = set(r".^$*+?{}[]\|()")


def text_to_pattern(text):
    parts = []
    for ch in str(text):
        if ch == "\n":
            parts.append(r"\n")
        elif ch == "\r":
            parts.append(r"\r")
        elif ch == "\t":
            parts.append(r"\t")
        elif ch in SPECIAL:
            parts.append("\\" + ch)
        else:
            parts.append(ch)
    return "".join(parts)


def find_blocks(text, block):
    if block == "":
        return {"pattern": "", "hits": []}
    pattern = text_to_pattern(block)
    hits = [
        {"index": m.start(), "line": text.count("\n", 0, m.start()) + 1}
        for m in re.finditer(pattern, text)
    ]
    return {"pattern": pattern, "hits": hits}


def format_report(block, result):
    lines = ["=== جستجوی بلوک ===", f"بلوک: {block!r}", f"الگو: {result['pattern']}"]
    lines.append(f"تعداد رخداد: {len(result['hits'])}")
    lines.extend(f"خط {hit['line']}" for hit in result["hits"])
    return "\n".join(lines)


if __name__ == "__main__":
    import sys

    block = sys.argv[1] if len(sys.argv) > 1 else "BEGIN\nمحتوا (نسخهٔ 1)\nEND"
    sample = (Path(__file__).parent / "sample.txt").read_text(encoding="utf-8")
    print(format_report(block, find_blocks(sample, block)))
