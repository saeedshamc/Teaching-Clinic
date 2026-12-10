"""تست پروژهٔ جلسهٔ ۳۳."""

from grep import count, field, first_word, grep, is_posix_digits, remove_digits


def test_grep():
    assert grep("cat\ndog\ncow", "^(cat|dog)$") == ["cat", "dog"]
    assert grep("a1\nb2", "[0-9]") == ["a1", "b2"]


def test_count():
    assert count("a1b2", "[0-9]") == 2
    assert count("abc", "[0-9]") == 0


def test_field():
    assert field("a,b,c", 2) == "b"
    assert field("a", 2) is None
    assert field("a,b", 0) is None


def test_remove_digits():
    assert remove_digits("a1b22") == "ab"
    assert remove_digits("abc") == "abc"


def test_is_posix_digits():
    assert is_posix_digits("0123") is True
    assert is_posix_digits("12a") is False


def test_first_word():
    assert first_word("abc123") == "abc"
    assert first_word("123abc") is None
