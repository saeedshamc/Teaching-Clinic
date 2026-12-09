"""تست پاسخ‌های جلسهٔ ۱۹."""

from solutions import (
    atomic_alternation,
    atomic_email,
    atomic_quoted,
    email_groups,
    plain_alternation,
    supports_atomic,
)


def test_atomic_alternation():
    assert atomic_alternation("abc") is False
    assert plain_alternation("abc") is True
    assert atomic_alternation("ac") is True


def test_atomic_quoted():
    assert atomic_quoted('"abc"') is True
    assert atomic_quoted('"a"b"') is False


def test_atomic_email():
    assert atomic_email("a@b.co") is True
    assert atomic_email("a@@b.co") is False


def test_email_groups():
    assert email_groups("a@b.co") == {"user": "a", "domain": "b", "tld": "co"}
    assert email_groups("a@b") is None


def test_supports_atomic():
    assert supports_atomic() is True
