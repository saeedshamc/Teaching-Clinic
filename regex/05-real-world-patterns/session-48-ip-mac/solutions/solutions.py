"""پاسخ تمرین‌های جلسهٔ ۴۸."""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "src"))

from ip_mac import (  # noqa: E402
    ip_to_int,
    is_ipv4,
    is_ipv6,
    is_mac,
    normalize_mac,
)


def kind_of(value):
    if is_ipv4(value):
        return "ipv4"
    if is_ipv6(value):
        return "ipv6"
    if is_mac(value):
        return "mac"
    return "unknown"


def is_private(value):
    n = ip_to_int(value)
    if n is None:
        return False
    first = n >> 24
    return (
        first == 10
        or (n >> 20) == ((172 << 4) | 1)
        or (n >> 16) == ((192 << 8) | 168)
        or first == 127
    )


def clean_addresses(values):
    out = []
    for value in values:
        raw = normalize_mac(value) if is_mac(value) else str(value).strip()
        if kind_of(raw) != "unknown" and raw not in out:
            out.append(raw)
    return out


def own_subnet(ip, cidr):
    network_text, _, mask_text = cidr.partition("/")
    network = ip_to_int(network_text)
    own = ip_to_int(ip)
    if network is None or own is None or not mask_text.isdigit():
        return False
    length = int(mask_text)
    if length > 32:
        return False
    mask = 0 if length == 0 else (0xFFFFFFFF << (32 - length)) & 0xFFFFFFFF
    return (own & mask) == (network & mask)
