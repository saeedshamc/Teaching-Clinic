"""جلسهٔ ۴۸: IP و MAC — محدودهٔ هر بخش، شکل‌های نوشتن و نرمال‌سازی."""

import ipaddress
import re

OCTET = r"(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])"
IPV4_RE = re.compile(rf"^{OCTET}(?:\.{OCTET}){{3}}\Z")
IPV4_CIDR_RE = re.compile(rf"^{OCTET}(?:\.{OCTET}){{3}}/(?:3[0-2]|[12]?[0-9])\Z")
IPV6_GROUP = re.compile(r"^[0-9a-f]{1,4}$", re.I)
MAC_COLON_RE = re.compile(r"^(?:[0-9a-f]{2}[:-]){5}[0-9a-f]{2}\Z", re.I)
MAC_DOTTED_RE = re.compile(r"^(?:[0-9a-f]{4}\.){2}[0-9a-f]{4}\Z", re.I)
IP_IN_TEXT = re.compile(r"\b(?:[0-9]{1,3}\.){3}[0-9]{1,3}\b")
MAC_IN_TEXT = re.compile(r"\b(?:[0-9a-f]{2}[:-]){5}[0-9a-f]{2}\b", re.I)


def text(value):
    return str(value or "")


def is_ipv4(value):
    return IPV4_RE.match(text(value)) is not None


def is_ipv4_cidr(value):
    return IPV4_CIDR_RE.match(text(value)) is not None


def is_ipv6(value):
    raw = text(value)
    if ":" not in raw:
        return False
    halves = raw.split("::")
    if len(halves) > 2:
        return False
    left = halves[0].split(":") if halves[0] else []
    right = halves[1].split(":") if len(halves) == 2 and halves[1] else []
    compressed = len(halves) == 2
    # با `::` حداقل یک گروه حذف می‌شود؛ بدون آن باید هر ۸ گروه نوشته شوند.
    too_many = len(left) + len(right) > 7
    broken = len(left) != 8
    if (compressed and too_many) or (not compressed and broken):
        return False
    return all(IPV6_GROUP.match(group) for group in left + right)


def is_mac(value):
    raw = text(value)
    return bool(MAC_COLON_RE.match(raw) or MAC_DOTTED_RE.match(raw))


def normalize_mac(value):
    raw = re.sub(r"[.:-]", "", text(value))
    if not re.match(r"^[0-9a-f]{12}\Z", raw, re.I):
        return None
    return ":".join(raw[i : i + 2] for i in range(0, 12, 2)).lower()


def ip_to_int(value):
    if not is_ipv4(value):
        return None
    total = 0
    for part in text(value).split("."):
        total = total * 256 + int(part)
    return total


def extract_ips(value):
    return IP_IN_TEXT.findall(text(value))


def extract_macs(value):
    return MAC_IN_TEXT.findall(text(value))


def library_check(value, version):
    """مقایسه با ipaddress؛ regex فقط شکل را می‌سنجد."""
    factory = ipaddress.IPv4Address if version == 4 else ipaddress.IPv6Address
    try:
        return str(factory(value))
    except ValueError as err:
        return f"{type(err).__name__}: {err}"
