"""پاک‌ساز کلمات تکراری با backreference."""

import json
import re

REPEATED = re.compile(r"\b(\w+)\s+\1\b", re.I)


def find_repeated(value):
    return [m.group(1) for m in REPEATED.finditer(str(value or ""))]


def collapse_once(value):
    """یک پاس اصلاح؛ سه تکرار پشت‌هم را کامل حل نمی‌کند."""
    return REPEATED.sub(r"\1", str(value or ""))


def collapse_all(value, limit=10):
    """اصلاح تا پایدار شدن، با سقف پاس‌ها تا حلقهٔ بی‌نهایت نشود."""
    current = str(value or "")
    passes = 0

    while passes < limit:
        nxt = collapse_once(current)
        if nxt == current:
            break
        current = nxt
        passes += 1

    return {"text": current, "passes": passes, "changed": passes > 0}


def count_words(value):
    return len([word for word in str(value or "").split() if word])


def report(value):
    words = find_repeated(value)
    collapsed = collapse_all(value)
    return {
        "removed": count_words(value) - count_words(collapsed["text"]),
        "words": words,
        "text": collapsed["text"],
        "passes": collapsed["passes"],
    }


if __name__ == "__main__":
    print("=== پیدا کردن تکرارها ===")
    sample = "the the cat sat sat down"
    print(f"{json.dumps(sample)} → {json.dumps(find_repeated(sample))}")

    print("=== یک بار اصلاح ===")
    for text in [sample, "a a a b"]:
        print(f"{json.dumps(text)} → {json.dumps(collapse_once(text))}")

    print("=== تا پایدار شدن ===")
    fixed = collapse_all("a a a b")
    print(f"{json.dumps('a a a b')} → {json.dumps(fixed['text'])} ({fixed['passes']} پاس)")

    print("=== گزارش ===")
    print(json.dumps(report(sample), separators=(",", ":")))
