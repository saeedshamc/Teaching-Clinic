"""تست پاسخ‌های جلسهٔ ۱۵."""

import re

from solutions import is_animal, is_color, is_fixed_words, match_extent


def test_animal():
    assert is_animal("cat") is True
    assert is_animal("dog") is True
    assert is_animal("cats") is False
    assert is_animal("hotdog") is False


def test_fixed_words():
    assert is_fixed_words("abc") is True
    assert is_fixed_words("def") is True
    assert is_fixed_words("abcdef") is False
    assert is_fixed_words("xxdef") is False


def test_colors():
    assert is_color("red") is True
    assert is_color("Green") is True
    assert is_color("gray") is False


def test_anchored_order_does_not_matter():
    assert re.search(r"^(a|ab)$", "ab") is not None
    assert re.search(r"^(ab|a)$", "ab") is not None


def test_unanchored_order_matters():
    assert match_extent("ab") == {"shortFirst": "a", "longFirst": "ab"}
