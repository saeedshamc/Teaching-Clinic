"""جلسهٔ ۵۸: پروژهٔ نهایی — پارسر لاگ با اعتبارسنجی و گزارش."""

import re

WEB_RE = re.compile(
    r'^(?P<ip>\S+) \S+ \S+ \[(?P<time>[^\]]+)\] "(?P<method>[A-Z]+) (?P<path>\S+)'
    r'(?: HTTP/(?P<version>\d\.\d))?" (?P<status>\d{3}) (?P<bytes>\d+|-)'
    r'(?: "(?P<referer>[^"]*)" "(?P<agent>[^"]*)")?\s*\Z'
)
SYSLOG_RE = re.compile(
    r"^(?P<time>[A-Z][a-z]{2} +\d{1,2} \d{2}:\d{2}:\d{2}) (?P<host>\S+) "
    r"(?P<program>[^:\[]+)(?:\[(?P<pid>\d+)\])?: (?P<message>.*)\Z"
)
OCTET = r"(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])"
IPV4_RE = re.compile(rf"^{OCTET}(?:\.{OCTET}){{3}}\Z")
LEVEL_RE = re.compile(r"\b(ERROR|WARN|INFO|DEBUG|FATAL)\b")
MAX_LINE = 8192


def text(value):
    return str(value or "")


def parse_web(line):
    m = WEB_RE.match(text(line))
    if not m:
        return None
    g = m.groupdict()
    return {
        "kind": "web",
        "ip": g["ip"],
        "validIp": IPV4_RE.match(g["ip"]) is not None,
        "time": g["time"],
        "method": g["method"],
        "path": g["path"],
        "version": g["version"] or "",
        "status": int(g["status"]),
        "bytes": 0 if g["bytes"] == "-" else int(g["bytes"]),
        "agent": g["agent"] or "",
    }


def parse_syslog(line):
    m = SYSLOG_RE.match(text(line))
    if not m:
        return None
    g = m.groupdict()
    level = LEVEL_RE.search(g["message"])
    return {
        "kind": "syslog",
        "time": g["time"].strip(),
        "host": g["host"],
        "program": g["program"].strip(),
        "pid": int(g["pid"]) if g["pid"] else None,
        "message": g["message"],
        "level": level.group(1) if level else "",
    }


def parse_line(line):
    raw = text(line)
    if len(raw) > MAX_LINE:
        return {"kind": "error", "reason": "too-long"}
    trimmed = raw.strip()
    if not trimmed:
        return {"kind": "error", "reason": "empty"}
    return parse_web(trimmed) or parse_syslog(trimmed) or {"kind": "error", "reason": "unparsed"}


def parse_log(source):
    entries = []
    errors = []
    for index, line in enumerate(text(source).split("\n")):
        if not line.strip():
            continue
        entry = parse_line(line.rstrip("\r"))
        if entry["kind"] == "error":
            errors.append({"line": index + 1, "reason": entry["reason"], "text": line})
        else:
            entries.append(entry)
    return {"entries": entries, "errors": errors}


def count_by(values):
    counts = {}
    for value in values:
        counts[value] = counts.get(value, 0) + 1
    return sorted(counts.items(), key=lambda item: (-item[1], str(item[0])))


def summarize(entries):
    web = [entry for entry in entries if entry["kind"] == "web"]
    syslog = [entry for entry in entries if entry["kind"] == "syslog"]
    status = {"ok": 0, "client": 0, "server": 0}
    total_bytes = 0
    for entry in web:
        total_bytes += entry["bytes"]
        if entry["status"] < 400:
            status["ok"] += 1
        elif entry["status"] < 500:
            status["client"] += 1
        else:
            status["server"] += 1
    paths = [{"path": path, "count": count} for path, count in count_by([entry["path"] for entry in web])[:3]]
    ips = [{"ip": ip, "count": count} for ip, count in count_by([entry["ip"] for entry in web])[:3]]
    levels = [
        {"level": level, "count": count}
        for level, count in count_by([entry["level"] for entry in syslog if entry["level"]])
    ]
    return {
        "total": len(entries),
        "web": len(web),
        "syslog": len(syslog),
        "status": status,
        "bytes": total_bytes,
        "topPaths": paths,
        "topIps": ips,
        "levels": levels,
    }


def to_csv(entries):
    rows = [["kind", "time", "value", "status", "bytes"]]
    for entry in entries:
        if entry["kind"] == "web":
            rows.append(["web", entry["time"], f"{entry['method']} {entry['path']}", str(entry["status"]), str(entry["bytes"])])
        else:
            rows.append(["syslog", entry["time"], f"{entry['program']}: {entry['message']}", "", ""])
    out = []
    for row in rows:
        cells = []
        for cell in row:
            if any(ch in cell for ch in '",\n'):
                cells.append('"' + cell.replace('"', '""') + '"')
            else:
                cells.append(cell)
        out.append(",".join(cells))
    return "\n".join(out)


def report(result):
    stats = summarize(result["entries"])
    lines = [
        f"خطوط: {stats['total']} (وب: {stats['web']}، syslog: {stats['syslog']})",
        f"وضعیت: 2xx/3xx={stats['status']['ok']} 4xx={stats['status']['client']} 5xx={stats['status']['server']}",
        f"حجم پاسخ: {stats['bytes']} بایت",
        f"خطای پارس: {len(result['errors'])}",
    ]
    if stats["topPaths"]:
        lines.append(f"پرتکرارترین مسیر: {stats['topPaths'][0]['path']} ({stats['topPaths'][0]['count']})")
    return "\n".join(lines)
