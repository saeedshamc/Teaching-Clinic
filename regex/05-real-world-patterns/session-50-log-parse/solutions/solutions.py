"""پاسخ تمرین‌های جلسهٔ ۵۰."""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "src"))

from log_parse import parse_nginx, parse_syslog, summarize  # noqa: E402


def parse_any(line):
    web = parse_nginx(line)
    if web:
        return {"kind": "web", "entry": web}
    syslog = parse_syslog(line)
    if syslog:
        return {"kind": "syslog", "entry": syslog}
    return None


def status_class(status):
    return f"{status // 100}xx"


def top_paths(entries, limit=3):
    counts = {}
    for entry in entries:
        path = entry.get("path") if entry else None
        if path:
            counts[path] = counts.get(path, 0) + 1
    ordered = sorted(counts.items(), key=lambda item: (-item[1], item[0]))
    return [{"path": path, "count": count} for path, count in ordered[:limit]]


def error_rate(lines):
    stats = summarize(lines)
    parsed = stats["total"] - stats["unparsed"]
    if not parsed:
        return 0
    errors = stats["clientError"] + stats["serverError"]
    return round(errors / parsed * 100, 1)
