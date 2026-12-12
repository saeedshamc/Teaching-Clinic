"""تست پاسخ‌های جلسهٔ ۴۹."""

from solutions import MESSAGES, dedupe_passwords, rate, report


def test_rate():
    assert rate("short") == "invalid"
    assert rate("Abcdef1!") == "strong"


def test_report_valid():
    r = report("Str0ng!Pass")
    assert r["valid"] is True
    assert r["missing"] == []
    assert r["rating"] == "strong"


def test_report_invalid():
    r = report("abc")
    assert r["valid"] is False
    assert r["missing"] == ["length", "upper", "digit", "symbol"]
    assert r["messages"] == [MESSAGES["length"], MESSAGES["upper"], MESSAGES["digit"], MESSAGES["symbol"]]


def test_report_space_and_repeats():
    r = report("aaa bbb1!")
    assert r["spaces"] is True
    assert r["repeats"] is True


def test_report_mask():
    assert report("Abcdef1!")["masked"] == "A******!"


def test_dedupe():
    assert dedupe_passwords(["a1", "a1", "b2"]) == ["a1", "b2"]
