"""تست پاسخ‌های جلسهٔ ۴۸."""

from solutions import clean_addresses, is_private, kind_of, own_subnet


def test_kind_of():
    assert kind_of("192.168.1.1") == "ipv4"
    assert kind_of("2001:db8::1") == "ipv6"
    assert kind_of("00:1A:2B:3C:4D:5E") == "mac"
    assert kind_of("nope") == "unknown"


def test_is_private():
    assert is_private("10.1.2.3") is True
    assert is_private("172.16.0.1") is True
    assert is_private("192.168.0.1") is True
    assert is_private("8.8.8.8") is False


def test_clean_addresses():
    assert clean_addresses(["192.168.1.1", " 192.168.1.1 ", "nope", "001a.2b3c.4d5e"]) == [
        "192.168.1.1",
        "00:1a:2b:3c:4d:5e",
    ]


def test_own_subnet():
    assert own_subnet("192.168.1.10", "192.168.1.0/24") is True
    assert own_subnet("192.168.2.10", "192.168.1.0/24") is False


def test_own_subnet_large_mask():
    assert own_subnet("10.0.0.1", "10.0.0.0/33") is False


def test_own_subnet_zero():
    assert own_subnet("10.0.0.1", "0.0.0.0/0") is True
