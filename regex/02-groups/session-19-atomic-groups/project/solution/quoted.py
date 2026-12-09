"""اعتبارسنج مقدار داخل نقل‌قول با گروه اتمیک (Python 3.11+)."""

import json
import re

QUOTED = re.compile(r'^"(?>[^"]*)"$')
GREEDY = re.compile(r'^".*"$')


def is_quoted(value):
    return QUOTED.search(str(value).strip() if value is not None else "") is not None


def unquote(value):
    text = str(value).strip() if value is not None else ""
    m = re.search(r'^"(?P<inner>[^"]*)"$', text)
    return m.group("inner") if m else None


def analyze(value):
    inner = unquote(value)
    if inner is None:
        return {"ok": False, "inner": None, "length": 0}
    return {"ok": True, "inner": inner, "length": len(inner)}


if __name__ == "__main__":
    print("=== اعتبارسنجی نقل‌قول ===")
    for text in ['"abc"', '""', '"a"b"', "abc"]:
        print(f"{json.dumps(text)} → {is_quoted(text)}")

    print("=== استخراج محتوا ===")
    for text in ['"abc"', '""']:
        print(f"{json.dumps(text)} → {json.dumps(unquote(text))}")

    print("=== اتمیک در برابر حریص ===")
    broken = '"a"b"'
    greedy = GREEDY.search(broken)
    print(
        f"{json.dumps(broken)} → اتمیک: {json.dumps(unquote(broken))}"
        f" | حریص: {json.dumps(greedy.group(0) if greedy else None)}"
    )

    print("=== گزارش ===")
    print(json.dumps(analyze('"report"'), ensure_ascii=False, separators=(",", ":")))

    print("=== گروه اتمیک در Python هست ===")
    m = re.search(r"^(?>(a+))b$", "aaab")
    print(f"^(?>(a+))b$ روی 'aaab' → گروه ۱: {m.group(1)!r}")
