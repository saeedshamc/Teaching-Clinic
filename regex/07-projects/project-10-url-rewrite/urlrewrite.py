"""پروژهٔ ۱۰: پاک‌سازی و بازنویسی نشانی: هاست، مسیر، پارامتر و کدگذاری."""

import re

URL_RE = re.compile(r"^([A-Za-z][A-Za-z0-9+.-]*)://([^/?#]*)([^?#]*)(?:\?([^#]*))?(#.*)?$")
TRACKING = re.compile(r"^(utm_.*|fbclid|gclid|mc_cid|mc_eid)$", re.I)
UNRESERVED = re.compile(r"^[A-Za-z0-9\-._~]$")


def normalize_percent(text):
    def repl(match):
        hex_digits = match.group(1)
        ch = chr(int(hex_digits, 16))
        if UNRESERVED.match(ch):
            return ch
        return "%" + hex_digits.upper()

    return re.sub(r"%([0-9A-Fa-f]{2})", repl, str(text))


def normalize_path(path):
    out = []
    for segment in str(path).split("/"):
        if segment == "" or segment == ".":
            continue
        if segment == "..":
            if out:
                out.pop()
            continue
        out.append(segment)
    return "/" + "/".join(out)


def rewrite_host(host, scheme, default_ports):
    name = str(host).lower()
    name = re.sub(r"\.$", "", name)
    if not default_ports:
        return name
    match = re.search(r":([0-9]+)$", name)
    if not match:
        return name
    port = int(match.group(1))
    if (scheme == "http" and port == 80) or (scheme == "https" and port == 443):
        name = name[: match.start()]
    return name


def rewrite_query(query, strip_tracking=True, sort_query=True):
    pairs = []
    for part in str(query).split("&"):
        if part == "":
            continue
        if "=" in part:
            raw_key, raw_value = part.split("=", 1)
            pairs.append({"key": normalize_percent(raw_key), "value": normalize_percent(raw_value), "has_eq": True})
        else:
            pairs.append({"key": normalize_percent(part), "value": "", "has_eq": False})

    if strip_tracking:
        pairs = [pair for pair in pairs if not TRACKING.match(pair["key"])]
    if sort_query:
        pairs.sort(key=lambda pair: (pair["key"], pair["value"]))
    return "&".join(
        f"{pair['key']}={pair['value']}" if pair["has_eq"] else pair["key"] for pair in pairs
    )


def rewrite_url(url, strip_tracking=True, sort_query=True, default_ports=True):
    raw = str(url).strip()
    match = URL_RE.match(raw)
    if not match:
        raise SyntaxError(f"bad url: {raw}")

    scheme = match.group(1).lower()
    host = rewrite_host(match.group(2), scheme, default_ports)
    path = normalize_path(normalize_percent(match.group(3) or ""))
    query = ""
    if match.group(4) is not None:
        query = rewrite_query(match.group(4), strip_tracking=strip_tracking, sort_query=sort_query)
    fragment = match.group(5)
    if fragment == "#":
        fragment = None

    return f"{scheme}://{host}{path}{'?' + query if query else ''}{fragment or ''}"


if __name__ == "__main__":
    urls = [
        "HTTPS://Example.COM:443/a//b/./c/?utm_source=x&b=2&a=1#top",
        "http://example.com:80/Path/%7Euser?fbclid=1&z=9&a=1",
        "https://shop.example.com/item/../cart/?utm_medium=email&gclid=abc",
        "https://example.com/a/%2e%2e/b",
        "https://example.com/search?q=a%20b&tag=%d8%a7",
        "HTTPS://Example.com/#",
    ]
    for url in urls:
        print(f"{url}\n  \u2192 {rewrite_url(url)}")
    try:
        rewrite_url("not a url")
    except SyntaxError as err:
        print(f"error \u2192 {err}")
