"""جایگزینی امن کلمات با alternation."""

import json
import re


def escape_literal(text):
    """کاراکترهای متاکاراکتر regex را escape می‌کند."""
    return re.sub(r"([.*+?^${}()|\[\]\\])", r"\\\1", str(text))


def build_alternation(keys, longest_first=True):
    items = sorted(keys, key=len, reverse=True) if longest_first else list(keys)
    return "|".join(escape_literal(key) for key in items)


def replace_tokens(text, mapping, longest_first=True, word_boundary=False):
    keys = list(mapping)
    if not keys:
        return {"text": str(text or ""), "counts": {}, "pattern": ""}

    source = build_alternation(keys, longest_first)
    pattern = rf"\b(?:{source})\b" if word_boundary else rf"(?:{source})"
    counts = {}

    def _replace(match):
        matched = match.group(0)
        counts[matched] = counts.get(matched, 0) + 1
        return mapping[matched]

    output = re.sub(pattern, _replace, str(text or ""))
    return {"text": output, "counts": counts, "pattern": pattern}


if __name__ == "__main__":
    mapping = {"file": "پرونده", "filename": "نام‌پرونده"}
    text = "filename and file"

    print("=== ترتیب ساده (اشتباه) ===")
    naive = replace_tokens(text, mapping, longest_first=False)
    print(f"{json.dumps(text, ensure_ascii=False)} با {naive['pattern']} → {json.dumps(naive['text'], ensure_ascii=False)}")

    print("=== ترتیب بلندترین اول ===")
    safe = replace_tokens(text, mapping)
    print(f"{json.dumps(text, ensure_ascii=False)} با {safe['pattern']} → {json.dumps(safe['text'], ensure_ascii=False)}")

    print("=== گزارش ===")
    print(json.dumps({"text": safe["text"], "counts": safe["counts"]}, ensure_ascii=False, separators=(",", ":")))
