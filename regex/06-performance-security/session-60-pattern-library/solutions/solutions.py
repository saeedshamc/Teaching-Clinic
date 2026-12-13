"""جلسهٔ ۶۰ — پاسخ تمرین‌ها: گسترش کتابخانهٔ الگو."""

import re


def is_valid_entry(entry):
    if not isinstance(entry, dict):
        return False
    pattern = entry.get("pattern")
    good = entry.get("good")
    bad = entry.get("bad")
    return (
        isinstance(entry.get("id"), str)
        and bool(entry["id"])
        and isinstance(pattern, re.Pattern)
        and isinstance(good, list)
        and isinstance(bad, list)
        and bool(good)
        and bool(bad)
        and isinstance(entry.get("description"), str)
        and bool(entry["description"])
    )


def add_pattern(library, entry):
    if not is_valid_entry(entry):
        return {"ok": False, "reason": "invalid-entry"}
    if any(item["id"] == entry["id"] for item in library):
        return {"ok": False, "reason": "duplicate-id"}
    failures = []
    for value in entry["good"]:
        if entry["pattern"].search(value) is None:
            failures.append(f"good:{value}")
    for value in entry["bad"]:
        if entry["pattern"].search(value) is not None:
            failures.append(f"bad:{value}")
    if failures:
        return {"ok": False, "reason": "examples-fail", "failures": failures}
    return {"ok": True, "library": [*library, entry]}


def remove_pattern(library, pattern_id):
    return [entry for entry in library if entry["id"] != pattern_id]


def check_health(library):
    failing = []
    for entry in library:
        if not is_valid_entry(entry):
            failing.append(entry.get("id", "unknown") if isinstance(entry, dict) else "unknown")
            continue
        broken = any(entry["pattern"].search(v) is None for v in entry["good"]) or any(
            entry["pattern"].search(v) is not None for v in entry["bad"]
        )
        if broken:
            failing.append(entry["id"])
    return {"total": len(library), "ok": not failing, "failing": failing}


def to_markdown(library):
    lines = ["| id | description | pattern |", "| --- | --- | --- |"]
    for entry in library:
        source = entry["pattern"].pattern.replace("|", r"\|")
        lines.append(f"| `{entry['id']}` | {entry['description']} | `{source}` |")
    return "\n".join(lines)


def validate_with(library, pattern_id, value):
    entry = next((item for item in library if item["id"] == pattern_id), None)
    if entry is None:
        return {"ok": False, "reason": "unknown-pattern"}
    raw = str(value or "")
    if len(raw) > 1024:
        return {"ok": False, "reason": "too-long"}
    ok = entry["pattern"].search(raw) is not None
    return {"ok": ok, "reason": "" if ok else "format"}
