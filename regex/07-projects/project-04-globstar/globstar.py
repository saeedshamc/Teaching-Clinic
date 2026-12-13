"""پروژهٔ ۰۴: تبدیل glob به regex با قاعده‌های شبیه gitignore."""

import json
import re

SPECIAL = set(".*+?^${}()|[]\\")


def escape_literal(ch):
    return "\\" + ch if ch in SPECIAL else ch


def translate_class(pattern, start):
    end = start + 1
    if end < len(pattern) and pattern[end] in "!^":
        end += 1
    if end < len(pattern) and pattern[end] == "]":
        end += 1
    while end < len(pattern) and pattern[end] != "]":
        end += 1
    if end >= len(pattern):
        raise SyntaxError(f"unclosed class in {pattern}")
    body = pattern[start + 1 : end]
    if body.startswith("!"):
        body = "^" + body[1:]
    return f"[{body}]", end + 1


def translate(pattern):
    source = str(pattern)
    negated = source.startswith("!")
    if negated:
        source = source[1:]

    dir_only = source.endswith("/")
    if dir_only:
        source = source[:-1]

    anchored = source.startswith("/") or "/" in source[:-1]
    if source.startswith("/"):
        source = source[1:]

    out = []
    i = 0
    while i < len(source):
        ch = source[i]
        if ch == "*":
            if source[i + 1 : i + 2] == "*":
                i += 2
                if source[i : i + 1] == "/":
                    i += 1
                    out.append("(?:.*/)?")
                else:
                    out.append(".*")
            else:
                i += 1
                out.append("[^/]*")
        elif ch == "?":
            i += 1
            out.append("[^/]")
        elif ch == "[":
            body, i = translate_class(source, i)
            out.append(body)
        elif ch == "\\" and i + 1 < len(source):
            out.append(escape_literal(source[i + 1]))
            i += 2
        else:
            out.append(escape_literal(ch))
            i += 1

    prefix = "^" if anchored else "(?:^|/)"
    return {
        "re": re.compile(prefix + "".join(out) + r"\Z"),
        "negated": negated,
        "dir_only": dir_only,
        "anchored": anchored,
    }


def compile_rules(lines):
    rules = []
    for line in lines:
        text = line.strip()
        if not text or text.startswith("#"):
            continue
        rules.append(translate(text))
    return rules


def matches(rules, path, is_dir=False):
    clean = re.sub(r"/+$", "", str(path))
    if clean.startswith("./"):
        clean = clean[2:]
    ignored = False
    for rule in rules:
        if rule["dir_only"] and not is_dir:
            continue
        if rule["re"].search(clean) is not None:
            ignored = not rule["negated"]
    return ignored


def filter_paths(rules, paths):
    out = []
    for item in paths:
        if isinstance(item, dict):
            if not matches(rules, item["path"], item.get("dir", False)):
                out.append(item)
        elif not matches(rules, item):
            out.append(item)
    return out


if __name__ == "__main__":
    rules = compile_rules(["*.log", "!keep.log", "build/", "/dist", "src/**/*.js", "src/*.tmp"])
    paths = [
        "a.log",
        "nested/b.log",
        "keep.log",
        "build",
        {"path": "build", "dir": True},
        "dist/x.js",
        "src/x.js",
        "src/deep/y/z.js",
        "src/a.tmp",
        "src/deep/b.tmp",
    ]
    for item in paths:
        is_dir = isinstance(item, dict)
        path = item["path"] if is_dir else item
        ignored = matches(rules, path, item.get("dir", False) if is_dir else False)
        print(f"{path:<18} {'dir ' if is_dir else 'file'} {'ignored' if ignored else '-'}")
    print("---")
    print(json.dumps(filter_paths(rules, paths)))
