"""پروژهٔ ۰۱: رنگ‌آمیزی کد با توکنایزر regex."""

import json
import re

RULES = [
    ("comment", re.compile(r"#[^\n]*")),
    ("string", re.compile(r'"(?:\\.|[^"\\])*"|\'(?:\\.|[^\'\\])*\''))
    ,
    ("number", re.compile(r"[0-9]+(?:\.[0-9]+)?")),
    ("keyword", re.compile(r"(?:if|else|while|return|let|fn)\b")),
    ("identifier", re.compile(r"[A-Za-z_][A-Za-z0-9_]*")),
    ("space", re.compile(r"\s+")),
    ("operator", re.compile(r"[+\-*/=<>!]=?")),
    ("punct", re.compile(r"[()[\]{},;:.]")),
]

COLORS = {
    "comment": 90,
    "string": 32,
    "number": 35,
    "keyword": 36,
    "identifier": 37,
    "operator": 33,
    "punct": 0,
    "space": 0,
}


def tokenize(code):
    tokens = []
    pos = 0
    while pos < len(code):
        for kind, rule in RULES:
            match = rule.match(code, pos)
            if match and match.end() > pos:
                tokens.append({"type": kind, "value": match.group(0), "start": pos})
                pos = match.end()
                break
        else:
            ch = code[pos]
            if ch in "\"'":
                raise SyntaxError(f"unterminated string at {pos}")
            raise SyntaxError(f"unexpected character {ch!r} at {pos}")
    return tokens


def highlight(code, color=False):
    out = []
    for token in tokenize(code):
        if not color or token["type"] == "space":
            out.append(token["value"])
        else:
            out.append(f"\x1b[{COLORS[token['type']]}m{token['value']}\x1b[0m")
    return "".join(out)


def summary(code):
    counts = {}
    for token in tokenize(code):
        if token["type"] == "space":
            continue
        counts[token["type"]] = counts.get(token["type"], 0) + 1
    return counts


if __name__ == "__main__":
    sample = 'let total = 42 + x1 # جمع ساده\nif total > 10.5 { print("big \\"one\\"") }'
    for token in tokenize(sample):
        if token["type"] != "space":
            print(f"{token['start']:>3} {token['type']:<10} {json.dumps(token['value'], ensure_ascii=False)}")
    print("---")
    print(highlight(sample))
    print("---")
    print(json.dumps(summary(sample), ensure_ascii=False))
