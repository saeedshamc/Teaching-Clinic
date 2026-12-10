"""تست پاسخ‌های جلسهٔ ۳۵."""

from solutions import expand, numbered, parse_deadline, search_window, spans, split_keep


def test_numbered():
    assert numbered("a1b22") == {"text": "a#b#", "count": 2}
    assert numbered("abc") == {"text": "abc", "count": 0}


def test_expand():
    assert expand("ab 12") == "[ab] 12"
    assert expand("12") == "12"


def test_split_keep():
    assert split_keep("a1b22c") == ["a", "1", "b", "22", "c"]
    assert split_keep("abc") == ["abc"]


def test_spans():
    assert spans("ab 12 cd") == [["ab", [0, 2]], ["cd", [6, 8]]]
    assert spans("12") == []


def test_parse_deadline():
    assert parse_deadline("2026-12") == {"year": "2026", "month": "12"}
    assert parse_deadline("2026 - 12") == {"year": "2026", "month": "12"}
    assert parse_deadline("2026-1") is None


def test_search_window():
    assert search_window("a12b34", 1, 3) == "12"
    assert search_window("a12b34", 2, 4) == "2"
    assert search_window("a12b34", 4, 4) is None
