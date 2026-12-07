"""پاسخ پروژهٔ جلسهٔ ۳: جستجوی متنی امن."""

import re
import sys
from pathlib import Path


def to_literal_pattern(query):
    return re.escape(str(query))


def literal_search(text, query):
    if query == "":
        return {"count": 0, "hits": []}
    hits = []
    for m in re.finditer(to_literal_pattern(query), text):
        line = text[: m.start()].count("\n") + 1
        hits.append({"index": m.start(), "line": line})
    return {"count": len(hits), "hits": hits}


def highlight_lines(text, query):
    if query == "":
        return []
    pattern = re.compile(to_literal_pattern(query))
    rows = []
    for number, line in enumerate(text.split("\n"), start=1):
        if pattern.search(line):
            rows.append({"line": number, "text": pattern.sub(lambda m: f"[{m.group(0)}]", line)})
    return rows


def main(argv):
    if len(argv) < 2 or not argv[1]:
        print('استفاده: py -3 literal_search.py "عبارت"', file=sys.stderr)
        return 2
    query = argv[1]
    text = (Path(__file__).parent / "sample.txt").read_text(encoding="utf-8")
    result = literal_search(text, query)
    print(f"عبارت: {query!r}")
    print(f"تعداد: {result['count']}")
    for row in highlight_lines(text, query):
        print(f"خط {row['line']}: {row['text']}")
    return 0 if result["count"] > 0 else 1


if __name__ == "__main__":
    sys.exit(main(sys.argv))
