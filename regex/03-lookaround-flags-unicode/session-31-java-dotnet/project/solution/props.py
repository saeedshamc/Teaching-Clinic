"""خوانندهٔ فایل خواص."""

import re


def text(value):
    return str(value or "")


def parse(value):
    entries = []
    for index, line in enumerate(text(value).splitlines(), 1):
        clean = re.sub(r"#.*$", "", line).strip()
        if not clean:
            continue
        m = re.fullmatch(r"(?P<key>[\w.-]+)\s*=\s*(?P<value>.*)", clean)
        if m:
            entries.append(
                {
                    "key": m.group("key"),
                    "value": m.group("value").strip(),
                    "line": index,
                }
            )
    return entries


def get_value(value, key):
    for entry in parse(value):
        if entry["key"] == key:
            return entry["value"]
    return None


def strip_comments(value):
    return re.sub(r"#.*$", "", text(value), flags=re.M)


def is_key(value):
    return re.fullmatch(r"[\w.-]+", text(value)) is not None


def unquote(value):
    m = re.fullmatch(r"(?P<q>[\"'])(?P<body>.*)(?P=q)", text(value))
    return m.group("body") if m else text(value)


def summary(value):
    entries = parse(value)
    return {"count": len(entries), "keys": [entry["key"] for entry in entries]}
