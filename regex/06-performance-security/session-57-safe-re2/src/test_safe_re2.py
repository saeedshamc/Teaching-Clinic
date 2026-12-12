"""تست‌های جلسهٔ ۵۷."""

from safe_re2 import analyze, engine_hint, is_linear_safe, to_go_syntax, unsafe_count, validate_subset


def test_linear_pattern():
    assert is_linear_safe(r"^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$") is True
    assert engine_hint(r"^\d+$") == "re2"


def test_lookaround_unsupported():
    assert is_linear_safe("(?=a)b") is False
    assert is_linear_safe("a(?<=b)") is False
    assert analyze("(?=a)b")["unsupported"] == ["lookahead"]


def test_backreference_and_atomic():
    assert is_linear_safe(r"(a)\1") is False
    assert is_linear_safe("(?>a+)b") is False
    assert is_linear_safe("a++") is False


def test_named_and_property():
    assert is_linear_safe(r"(?<word>\p{L}+)") is True
    assert analyze(r"(?<word>\p{L}+)")["unsupported"] == []


def test_to_go_syntax():
    assert to_go_syntax(r"(?<year>\d{4})") == r"(?P<year>\d{4})"
    assert to_go_syntax(r"(?P<year>\d{4})") == r"(?P<year>\d{4})"


def test_validate_subset():
    rows = validate_subset(["^a+$", r"(a)\1"])
    assert [row["linear"] for row in rows] == [True, False]
    assert unsafe_count(["^a+$", r"(a)\1", "(?=x)"]) == 2
