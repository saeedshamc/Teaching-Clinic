"""تست پاسخ‌های جلسهٔ ۲۰."""

from solutions import (
    at_least_two,
    empty_loop_ok,
    error_kind,
    greedy_vs_lazy,
    optional_digits,
    repeat_ab_group,
    valid_price,
    valid_price_loose,
)


def test_optional_digits():
    assert optional_digits("") is True
    assert optional_digits("42") is True
    assert optional_digits("123") is False


def test_at_least_two():
    assert at_least_two("aa") is True
    assert at_least_two("a") is False


def test_repeat_ab_group():
    assert repeat_ab_group("") is True
    assert repeat_ab_group("abab") is True
    assert repeat_ab_group("ababab") is False


def test_empty_loop_ok():
    assert empty_loop_ok("aaa") is True
    assert empty_loop_ok("b") is False


def test_error_kind():
    assert error_kind(r"a{2,1}") == "order"
    assert error_kind(r"a**") == "repeat"
    assert error_kind(r"a{1,2}{3}") == "repeat"
    assert error_kind(r"a{1,2}") is None


def test_greedy_vs_lazy():
    assert greedy_vs_lazy("aaaa") == {"greedy": "aaa", "lazy": "aa"}
    assert greedy_vs_lazy("aa") == {"greedy": "aa", "lazy": "aa"}


def test_valid_price():
    assert valid_price("1.5") is True
    assert valid_price("1.25") is True
    assert valid_price("7") is True
    assert valid_price("1.") is False
    assert valid_price("1.234") is False


def test_loose_allows_trailing_dot():
    assert valid_price_loose("1.") is True
    assert valid_price("1.") is False
