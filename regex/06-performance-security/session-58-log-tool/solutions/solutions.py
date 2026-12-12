"""پاسخ تمرین‌های جلسهٔ ۵۸."""

import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "src"))

from logtool import count_by, parse_log, report, summarize, to_csv  # noqa: E402


def filter_by_kind(entries, kind):
    return [entry for entry in entries if entry["kind"] == kind]


def error_rate(entries):
    web = filter_by_kind(entries, "web")
    if not web:
        return 0
    errors = sum(1 for entry in web if entry["status"] >= 400)
    return round(errors / len(web) * 100, 1)


def slowest_by_bytes(entries, limit=3):
    web = sorted(filter_by_kind(entries, "web"), key=lambda entry: -entry["bytes"])
    return [{"path": entry["path"], "bytes": entry["bytes"]} for entry in web[:limit]]


def group_by_program(entries):
    programs = [entry["program"] for entry in filter_by_kind(entries, "syslog")]
    return [{"program": program, "count": count} for program, count in count_by(programs)]


def invalid_ip_entries(entries):
    return [entry for entry in filter_by_kind(entries, "web") if not entry["validIp"]]


def analyze(source):
    result = parse_log(source)
    return {
        "summary": summarize(result["entries"]),
        "errors": result["errors"],
        "errorRate": error_rate(result["entries"]),
        "slowest": slowest_by_bytes(result["entries"]),
        "programs": group_by_program(result["entries"]),
        "invalidIps": [entry["ip"] for entry in invalid_ip_entries(result["entries"])],
        "report": report(result),
        "csv": to_csv(result["entries"]),
    }


def to_json(source):
    result = parse_log(source)
    return json.dumps({"entries": result["entries"], "errors": result["errors"]}, ensure_ascii=False, indent=2)
