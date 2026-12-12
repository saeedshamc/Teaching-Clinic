"""نمایش جلسهٔ ۴۸."""

from ip_mac import (
    extract_ips,
    ip_to_int,
    is_ipv4,
    is_ipv4_cidr,
    is_ipv6,
    is_mac,
    library_check,
    normalize_mac,
)

print("=== جلسهٔ ۴۸: IP و MAC ===")
for value in ["192.168.1.1", "255.255.255.255", "256.1.1.1", "192.168.01.1", "1.2.3", "10.0.0.0/8", "10.0.0.0/33"]:
    print(f"{value:20} ipv4={is_ipv4(value)!s:5} cidr={is_ipv4_cidr(value)}")
print()
for value in ["::1", "2001:db8::1", "2001:0db8:0000:0000:0000:0000:0000:0001", "2001:db8::1::2", "::ffff:192.168.1.1", "fe80::1%eth0"]:
    print(f"{value:42} ipv6={is_ipv6(value)}")
print()
for value in ["00:1A:2B:3C:4D:5E", "00-1a-2b-3c-4d-5e", "001a.2b3c.4d5e", "0:1a:2b:3c:4d:5e"]:
    print(f"{value:22} mac={is_mac(value)!s:5} normalized={normalize_mac(value)}")
print()
print(f"ip_to_int('192.168.1.1') → {ip_to_int('192.168.1.1')}")
print(f"extract_ips → {extract_ips('از 10.0.0.1 به 10.0.0.2 و 999.1.1.1')}")
print()
print("=== مقایسه با ipaddress ===")
for value in ["192.168.1.1", "192.168.01.1", "::ffff:192.168.1.1"]:
    print(f"{value:22} ipaddress → {library_check(value, 4 if '.' in value else 6)}")
