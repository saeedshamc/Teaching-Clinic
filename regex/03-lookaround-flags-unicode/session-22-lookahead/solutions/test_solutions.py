"""تست پاسخ‌های جلسهٔ ۲۲."""

from solutions import (
    ends_with_bar,
    first_match,
    foo_before_bar,
    has_both,
    has_lower_upper,
    has_px_value,
    not_px_value,
    peek_three,
    split_camel,
)


def test_px():
    assert has_px_value("12px") is True
    assert has_px_value("12em") is False
    assert has_px_value("1px 2em") is True


def test_not_px():
    assert not_px_value("34em") is True
    assert not_px_value("12px") is False
    assert first_match(r"\d+(?!px)", "12px") == "1"


def test_foo_before_bar():
    assert foo_before_bar("foobar") is True
    assert foo_before_bar("foobaz") is False
    assert first_match(r"foo(?=bar)", "foobar") == "foo"


def test_has_both():
    assert has_both("ba") is True
    assert has_both("a") is False


def test_lower_upper():
    assert has_lower_upper("aB") is True
    assert has_lower_upper("ab") is False
    assert has_lower_upper("AB") is False


def test_ends_with_bar():
    assert ends_with_bar("bar") is True
    assert ends_with_bar("barx") is False
    assert ends_with_bar("foobar") is True


def test_peek_three():
    assert peek_three("1234") == {"match": "1", "groups": ["123"]}
    assert peek_three("12") is None


def test_split_camel():
    assert split_camel("fooBarBaz") == "foo-Bar-Baz"
    assert split_camel("foo") == "foo"
