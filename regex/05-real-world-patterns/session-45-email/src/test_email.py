"""تست الگوی ایمیل جلسهٔ ۴۵."""

import pytest

from email_tools import (
    domain,
    extract,
    is_upper_domain,
    is_valid,
    local_part,
    mask,
    normalize,
)


@pytest.mark.parametrize("value", ["a@b.co", "first.last+tag@sub.example.com", "user_name@mail-server.io", "a@b.c.d.e.com"])
def test_valid(value):
    assert is_valid(value) is True


@pytest.mark.parametrize("value", ["a@b", "a@.com", "@b.com", "a b@c.com", "a@b..com", "a@b.c", "a@-b.com", "a@b-.com"])
def test_invalid(value):
    assert is_valid(value) is False


def test_extract():
    assert extract("mail a@b.co و c@d.org.") == ["a@b.co", "c@d.org"]
    assert extract("هیچ") == []


def test_parts():
    assert local_part("A.B@Ex.com") == "A.B"
    assert domain("A.B@Ex.Com") == "ex.com"
    assert local_part("bad") is None


def test_mask():
    assert mask("saeed@example.com") == "s***@example.com"
    assert mask("ab@example.com") == "**@example.com"
    assert mask("bad") == "bad"


def test_is_upper_domain():
    assert is_upper_domain("a@B.com") is True
    assert is_upper_domain("A@b.com") is False


def test_normalize():
    assert normalize("  A@Ex.COM ") == "A@ex.com"
    assert normalize("bad") == "bad"
