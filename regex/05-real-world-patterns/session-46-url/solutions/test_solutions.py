"""تست پاسخ‌های جلسهٔ ۴۶."""

from solutions import dedupe, host_of, is_valid, normalize, parse, strip_tracking


def test_is_valid():
    assert is_valid("https://a.com") is True
    assert is_valid("ftp://a.com") is False


def test_parse():
    assert parse("https://a.com:8443/x")["port"] == "8443"
    assert parse("https://a.com")["path"] == "/"


def test_strip_tracking():
    assert strip_tracking("https://a.com/?utm_medium=x&ref=1") == "https://a.com/?ref=1"


def test_normalize():
    assert normalize("HTTP://A.com:80/x") == "http://a.com/x"


def test_host_of():
    assert host_of("https://Sub.A.com/x") == "sub.a.com"
    assert host_of("nope") is None


def test_dedupe():
    assert dedupe(["https://A.com/x?utm_source=a", "https://a.com/x", "https://b.com"]) == [
        "https://a.com/x",
        "https://b.com/",
    ]
