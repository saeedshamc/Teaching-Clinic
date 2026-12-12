"""تست‌های جلسهٔ ۴۸."""

from ip_mac import (
    extract_ips,
    extract_macs,
    ip_to_int,
    is_ipv4,
    is_ipv4_cidr,
    is_ipv6,
    is_mac,
    normalize_mac,
)


def test_valid_ipv4():
    for value in ["0.0.0.0", "192.168.1.1", "255.255.255.255", "10.0.0.255"]:
        assert is_ipv4(value) is True, value


def test_invalid_ipv4():
    for value in ["256.1.1.1", "1.2.3", "1.2.3.4.5", "01.2.3.4", "a.b.c.d", "1.2.3.4\n"]:
        assert is_ipv4(value) is False, value


def test_cidr():
    assert is_ipv4_cidr("10.0.0.0/8") is True
    assert is_ipv4_cidr("192.168.1.1/32") is True
    assert is_ipv4_cidr("192.168.1.1/33") is False
    assert is_ipv4_cidr("192.168.1.1") is False


def test_ipv6():
    for value in ["::1", "2001:db8::1", "fe80::1", "2001:0db8:0000:0000:0000:0000:0000:0001"]:
        assert is_ipv6(value) is True, value
    for value in [":::", "2001:db8:::1", "2001:db8::1::2", "2001:0db8:0000:0000:0000:0000:0000:0001:2", "abcd", "2001:db8:zzzz::1"]:
        assert is_ipv6(value) is False, value


def test_mac():
    for value in ["00:1a:2b:3c:4d:5e", "00-1A-2B-3C-4D-5E", "001a.2b3c.4d5e"]:
        assert is_mac(value) is True, value
    for value in ["00:1a:2b:3c:4d", "00:1a:2b:3c:4d:5e:6f", "0:1a:2b:3c:4d:5e", "zz:1a:2b:3c:4d:5e"]:
        assert is_mac(value) is False, value


def test_normalize_mac():
    assert normalize_mac("00-1A-2B-3C-4D-5E") == "00:1a:2b:3c:4d:5e"
    assert normalize_mac("001a.2b3c.4d5e") == "00:1a:2b:3c:4d:5e"
    assert normalize_mac("nope") is None


def test_ip_to_int():
    assert ip_to_int("0.0.0.1") == 1
    assert ip_to_int("192.168.1.1") == 3232235777
    assert ip_to_int("999.1.1.1") is None


def test_extract():
    assert extract_ips("از 10.0.0.1 به 10.0.0.2 و 999.1.1.1") == ["10.0.0.1", "10.0.0.2", "999.1.1.1"]
    assert extract_macs("کارت 00:1A:2B:3C:4D:5E و 00-1a-2b-3c-4d-5f") == [
        "00:1A:2B:3C:4D:5E",
        "00-1a-2b-3c-4d-5f",
    ]


def test_loopback_and_private():
    assert is_ipv4("127.0.0.1") is True
    assert is_ipv4("172.16.0.1") is True


def test_zero_is_valid():
    assert is_ipv4("0.0.0.0") is True
    assert is_ipv4("0.0.0") is False


def test_octet_boundary():
    assert is_ipv4("255.255.255.255") is True
    assert is_ipv4("256.255.255.255") is False


def test_leading_zero_rejected():
    assert is_ipv4("192.168.001.1") is False


def test_ipv6_full_form():
    assert is_ipv6("2001:0db8:0000:0000:0000:0000:0000:0001") is True


def test_ipv6_compressed_middle():
    assert is_ipv6("2001:db8::8a2e:370:7334") is True


def test_mac_uppercase():
    assert is_mac("AA:BB:CC:DD:EE:FF") is True
