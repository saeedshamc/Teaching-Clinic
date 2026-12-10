"""پاسخ تمرین‌های جلسهٔ ۴۱."""

import re


def text(value):
    return str(value or "")


def replace_all(value, pattern, replacement, flags=0):
    return re.sub(pattern, replacement, text(value), flags=flags)


def replace_in_files(files, pattern, replacement, flags=0):
    out = {}
    changed = 0
    matches = 0
    for name, content in files.items():
        matches += len(re.findall(pattern, content, flags))
        out[name] = re.sub(pattern, replacement, content, flags=flags)
        if out[name] != content:
            changed += 1
    return {"files": out, "changed": changed, "matches": matches}


def preview(before, after):
    a = text(before).split("\n")
    b = text(after).split("\n")
    lines = []
    for index in range(max(len(a), len(b))):
        old = a[index] if index < len(a) else None
        new = b[index] if index < len(b) else None
        if old == new:
            lines.append(f"  {old}")
        else:
            lines.append(f"- {old}")
            lines.append(f"+ {new}")
    return "\n".join(lines)


def template(name=None):
    return rf"[\g<{name}>]" if name else "[$1]"


def replace_multiline(value, pattern, replacement):
    return replace_all(value, pattern, replacement, re.S)
