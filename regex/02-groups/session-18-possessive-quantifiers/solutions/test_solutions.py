"""تست پاسخ‌های جلسهٔ ۱۸."""

from solutions import atomic_quoted, is_simple_email, repeating_a, supports_possessive


def test_supports_possessive():
    assert supports_possessive() is True


def test_atomic_equivalent():
    assert atomic_quoted('"abc"') is False
    assert atomic_quoted('""') is False


def test_email():
    assert is_simple_email("a@b.co") is True
    assert is_simple_email("a@@b.co") is False
    assert is_simple_email("a@b") is False


def test_possessive_vs_greedy():
    assert repeating_a("aaa") == {"possessive": None, "greedy": "aaa"}
