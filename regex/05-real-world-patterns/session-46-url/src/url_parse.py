"""جلسهٔ ۴۶: URL — تجزیه با regex و مقایسه با urllib."""

import re

URL_RE = re.compile(
    r"^(?P<scheme>https?)://(?P<host>[^/?#\s:]+)(?::(?P<port>\d{1,5}))?"
    r"(?P<path>/[^?#\s]*)?(?:\?(?P<query>[^#\s]*))?(?:#(?P<fragment>\S*))?$",
    re.I,
)
EXTRACT = re.compile(r"https?://[^\s<>\"']+")


def text(value):
    return str(value or "")


def is_valid(value):
    return URL_RE.match(text(value)) is not None


def extract(value):
    return EXTRACT.findall(text(value))


def parse(value):
    m = URL_RE.match(text(value))
    if not m:
        return None
    groups = m.groupdict()
    return {
        "scheme": groups["scheme"].lower(),
        "host": groups["host"].lower(),
        "port": groups["port"] or "",
        "path": groups["path"] or "/",
        "query": groups["query"] or "",
        "fragment": groups["fragment"] or "",
    }


def strip_tracking(value):
    m = re.match(r"([^?]+)(?:\?([^#]*))?(#.*)?$", text(value))
    if not m or not m.group(2):
        return text(value)
    kept = [p for p in m.group(2).split("&") if p and not p.startswith("utm_") and not p.startswith("fbclid=")]
    query = "?" + "&".join(kept) if kept else ""
    return f"{m.group(1)}{query}{m.group(3) or ''}"


def normalize(value):
    parts = parse(value)
    if not parts:
        return text(value)
    default = (parts["scheme"] == "http" and parts["port"] == "80") or (
        parts["scheme"] == "https" and parts["port"] == "443"
    )
    port = "" if default or not parts["port"] else f":{parts['port']}"
    query = f"?{parts['query']}" if parts["query"] else ""
    fragment = f"#{parts['fragment']}" if parts["fragment"] else ""
    return f"{parts['scheme']}://{parts['host']}{port}{parts['path']}{query}{fragment}"


def is_relative(value):
    raw = text(value)
    return raw != "" and re.match(r"[a-z][a-z0-9+.-]*:", raw, re.I) is None
