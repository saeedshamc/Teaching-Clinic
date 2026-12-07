"""پاسخ تمرین‌های جلسهٔ ۷."""

import re

ANSWERS = [
    {"id": 1, "pattern": r"\bcat\b", "positives": ["a cat.", "cat"], "negatives": ["concatenate", "cats"]},
    {"id": 2, "pattern": r"\bcat", "positives": ["cat", "cats"], "negatives": ["concat"]},
    {"id": 3, "pattern": r"\b\d\d\b", "positives": ["a 42 b"], "negatives": ["421"]},
    {"id": 4, "pattern": r"\Bcat\B", "positives": ["concatenate"], "negatives": ["cat"]},
    {"id": 5, "pattern": r"\bfoo\b", "positives": ["foo-bar"], "negatives": ["foobar"]},
    {"id": 6, "pattern": r"(^| )TODO\b", "positives": ["TODO: x", "a TODO: y"], "negatives": ["xTODO"]},
]


def find_whole_word(text, term):
    """پاسخ ۸: در Python، \\b برای حروف فارسی هم کار می‌کند."""
    if term == "":
        return {"supported": True, "hits": [], "reason": ""}
    pattern = re.compile(rf"\b{re.escape(term)}\b")
    hits = [{"index": m.start(), "value": m.group(0)} for m in pattern.finditer(text)]
    return {"supported": True, "hits": hits, "reason": ""}
