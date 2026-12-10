"""جلسهٔ ۴۲: توضیح الگو و بررسی پشتیبانی flavor."""

import re

SUPPORT_PROBES = {
    "lookahead": r"a(?=b)",
    "lookbehind": r"(?<=a)b",
    "named": r"(?P<w>a)",
    "backreference": r"(a)\1",
    "possessive": r"a++",
    "atomic": r"(?>a)",
    "inline_verbose": r"(?x) a",
    "inline_flags": r"(?i) a",
    "unicode_prop": r"\p{L}",
    "unicode_digit": r"\d",
}


def explain(pattern):
    tokens = []
    src = str(pattern or "")
    i = 0

    while i < len(src):
        ch = src[i]
        if ch == "\\":
            pair = src[i : i + 2]
            nxt = src[i + 1] if i + 1 < len(src) else ""
            if nxt in "pPZ":
                close = src.find("}", i)
                if nxt in "pP" and close != -1:
                    pair = src[i : close + 1]
                    i = close + 1
                else:
                    i += 2
            else:
                i += 2
            tokens.append({"type": "class", "value": pair})
            continue
        if ch == "[":
            close = src.find("]", i + 1)
            end = len(src) if close == -1 else close + 1
            tokens.append({"type": "class", "value": src[i:end]})
            i = end
            continue
        if ch == "(":
            prefix = "("
            if src.startswith("(?:", i):
                prefix = "(?:"
            elif src.startswith("(?=", i) or src.startswith("(?!", i):
                prefix = src[i : i + 3]
            elif src.startswith("(?<=", i) or src.startswith("(?<!", i):
                prefix = src[i : i + 4]
            elif src.startswith("(?P<", i):
                prefix = src[i : src.find(">", i) + 1]
            elif src.startswith("(?<", i):
                prefix = src[i : src.find(">", i) + 1]
            elif src.startswith("(?", i):
                prefix = src[i : src.find(")", i) + 1]
            tokens.append({"type": "group", "value": prefix})
            i += len(prefix)
            continue
        if ch in "*+?" or (ch == "{" and re.match(r"\{\d+(,\d*)?\}", src[i:])):
            if ch == "{":
                match = re.match(r"\{\d+(,\d*)?\}", src[i:])
                tokens.append({"type": "quantifier", "value": match.group(0)})
                i += len(match.group(0))
            else:
                value = ch
                if i + 1 < len(src) and src[i + 1] in "?+":
                    value += src[i + 1]
                    i += 1
                tokens.append({"type": "quantifier", "value": value})
                i += 1
            continue
        if ch in "^$":
            tokens.append({"type": "anchor", "value": ch})
            i += 1
            continue
        if ch == ")":
            tokens.append({"type": "group-close", "value": ch})
            i += 1
            continue
        if ch == "|":
            tokens.append({"type": "alternation", "value": ch})
            i += 1
            continue
        if ch == ".":
            tokens.append({"type": "dot", "value": ch})
            i += 1
            continue
        tokens.append({"type": "literal", "value": ch})
        i += 1

    return tokens


def flavor_support(pattern):
    try:
        re.compile(pattern)
        python = True
    except re.error:
        python = False
    return {"js": None, "python": python}


def summary(pattern):
    tokens = explain(pattern)
    counts = {}
    for token in tokens:
        counts[token["type"]] = counts.get(token["type"], 0) + 1
    return {"tokens": len(tokens), "counts": counts}


def python_support_table():
    return {name: flavor_support(pattern)["python"] for name, pattern in SUPPORT_PROBES.items()}
