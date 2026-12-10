"""تست پروژهٔ جلسهٔ ۲۹."""

from processor import (
    collapse,
    count,
    mask_digits,
    number_lines,
    numbers,
    replace_all,
    titles,
)


def test_numbers():
    assert numbers("a1b22") == ["1", "22"]
    assert numbers("abc") == []


def test_count():
    assert count("a1b2", r"\d") == 2
    assert count("abc", r"\d") == 0


def test_titles():
    assert titles("# A\ntext\n## B") == ["A", "B"]


def test_replace_all_escapes_needle():
    assert replace_all("a.b a.b", "a.b", "X") == "X X"
    assert replace_all("abc", "", "X") == "abc"


def test_collapse():
    assert collapse(" a   b\tc ") == "a b c"


def test_mask_digits():
    assert mask_digits("a1b22") == "a#b##"


def test_number_lines():
    assert number_lines("a\nb") == "1: a\n2: b"
