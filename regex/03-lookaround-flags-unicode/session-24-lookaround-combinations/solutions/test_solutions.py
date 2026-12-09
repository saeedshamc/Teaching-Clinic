"""تست پاسخ‌های جلسهٔ ۲۴."""

from solutions import (
    all_pairs,
    camel_to_kebab,
    dollars_only,
    exact_three,
    last_word,
    separate_units,
    split_at_border,
    whole_word,
)


def test_dollars_only():
    assert dollars_only("$12.50") == "12"
    assert dollars_only("$12.5") is None
    assert dollars_only("12.50$") is None


def test_exact_three():
    assert exact_three("1234 567") == "567"
    assert exact_three("1234") is None
    assert exact_three("12") is None


def test_separate_units():
    assert separate_units("10px 20em") == "10 px 20 em"
    assert separate_units("abc") == "abc"


def test_split_at_border():
    assert split_at_border("10px") == ["10", "px"]
    assert split_at_border("px10") == ["px10"]


def test_all_pairs():
    assert all_pairs("abcd") == ["ab", "bc", "cd"]
    assert all_pairs("a") == []


def test_last_word():
    assert last_word("ab cd") == "cd"
    assert last_word("ab cd ") is None
    assert last_word("ab") is None


def test_whole_word():
    assert whole_word("cat scatter", "cat") is True
    assert whole_word("scatter", "cat") is False
    assert whole_word("a.b a.b", "a.b") is True


def test_camel_to_kebab():
    assert camel_to_kebab("fooBar") == "foo-Bar"
    assert camel_to_kebab("FooBar") == "Foo-Bar"
    assert camel_to_kebab("foobar") == "foobar"
