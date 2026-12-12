"""تست پاسخ‌های جلسهٔ ۵۶."""

import re

from solutions import anchored_validation, fastest, speedup, suggestions


def test_suggestions():
    assert any("کلاس کاراکتر" in note for note in suggestions("(a|b|c)"))
    assert any("non-capturing" in note for note in suggestions(r"(\w+)"))
    assert any("تنبل" in note for note in suggestions("a.*?b"))
    assert any("لنگر" in note for note in suggestions(r"\d{3}"))


def test_full_pattern():
    assert suggestions(r"^\d{3}$") == []


def test_speedup():
    result = speedup(re.compile("needle"), re.compile("^needle"), "x" * 500 + "hay")
    assert result["same"] is True
    assert isinstance(result["ratio"], float)


def test_fastest():
    best = fastest([re.compile("a"), re.compile("b")], "a")
    assert best["ms"] >= 0
    assert hasattr(best["pattern"], "search")


def test_anchored_validation():
    assert anchored_validation(r"\d+") == r"^(?:\d+)$"
    assert anchored_validation(r"^\d+$") == r"^\d+$"


def test_anchor_keeps_result():
    plain = re.compile(r"^\d+$")
    wrapped = re.compile(anchored_validation(r"\d+"))
    assert (plain.search("123") is not None) == (wrapped.search("123") is not None)
    assert (plain.search("12a") is not None) == (wrapped.search("12a") is not None)
