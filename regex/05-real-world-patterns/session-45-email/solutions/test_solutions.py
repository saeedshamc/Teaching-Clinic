"""تست پاسخ‌های جلسهٔ ۴۵."""

from solutions import domain, extract, is_valid, mask, normalize, reject_reason


def test_is_valid():
    assert is_valid("a@b.co") is True
    assert is_valid("a@b") is False


def test_extract():
    assert extract("x a@b.co y c@d.org") == ["a@b.co", "c@d.org"]


def test_domain():
    assert domain("a@B.Co") == "b.co"


def test_mask():
    assert mask("saeed@example.com") == "s***@example.com"
    assert mask("x@y.z") == "*@y.z"


def test_normalize():
    assert normalize(" A@B.Co ") == "A@b.co"


def test_reject_reason():
    assert reject_reason("a b@c.com") == "کاراکتر محلی"
    assert reject_reason("a@b..com") == "دامنه"
    assert reject_reason("a@b.co") is None
    assert reject_reason("a@@b.co") == "تعداد @"
