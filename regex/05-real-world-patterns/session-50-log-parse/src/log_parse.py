"""جلسهٔ ۵۰: پارس لاگ — گروه‌های نام‌دار روی خط نیم‌ساخت‌یافته."""

import re

NGINX_RE = re.compile(
    r'^(?P<ip>\S+) \S+ \S+ \[(?P<time>[^\]]+)\] "(?P<method>[A-Z]+) (?P<path>\S+)'
    r'(?: HTTP/(?P<version>\d\.\d))?" (?P<status>\d{3}) (?P<bytes>\d+|-)'
    r'(?: "(?P<referer>[^"]*)" "(?P<agent>[^"]*)")?\s*\Z'
)
SYSLOG_RE = re.compile(
    r"^(?P<time>[A-Z][a-z]{2} +\d{1,2} \d{2}:\d{2}:\d{2}) (?P<host>\S+) "
    r"(?P<program>[^:\[]+)(?:\[(?P<pid>\d+)\])?: (?P<message>.*)\Z"
)
LEVEL_RE = re.compile(r"\b(?P<level>ERROR|WARN|INFO|DEBUG|FATAL)\b")


def text(value):
    return str(value or "")


def parse_nginx(line):
    m = NGINX_RE.match(text(line))
    if not m:
        return None
    g = m.groupdict()
    return {
        "ip": g["ip"],
        "time": g["time"],
        "method": g["method"],
        "path": g["path"],
        "version": g["version"] or "",
        "status": int(g["status"]),
        "bytes": 0 if g["bytes"] == "-" else int(g["bytes"]),
        "referer": g["referer"] or "",
        "agent": g["agent"] or "",
        "ok": g["status"].startswith(("2", "3")),
    }


def parse_syslog(line):
    m = SYSLOG_RE.match(text(line))
    if not m:
        return None
    g = m.groupdict()
    return {
        "time": g["time"].strip(),
        "host": g["host"],
        "program": g["program"].strip(),
        "pid": int(g["pid"]) if g["pid"] else None,
        "message": g["message"],
        "level": level_of(g["message"]),
    }


def level_of(value):
    m = LEVEL_RE.search(text(value))
    return m.group("level") if m else ""


def summarize(lines):
    result = {"total": 0, "ok": 0, "clientError": 0, "serverError": 0, "unparsed": 0}
    for line in lines:
        result["total"] += 1
        entry = parse_nginx(line)
        if not entry:
            result["unparsed"] += 1
        elif entry["status"] < 400:
            result["ok"] += 1
        elif entry["status"] < 500:
            result["clientError"] += 1
        else:
            result["serverError"] += 1
    return result
