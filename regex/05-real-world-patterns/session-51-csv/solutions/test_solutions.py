"""تست پاسخ‌های جلسهٔ ۵۱."""

from solutions import delimiter_of, fixed_width, parse, stats, to_csv, validate


def test_parse():
    assert parse('a,b\nc,"d,e"') == [["a", "b"], ["c", "d,e"]]


def test_parse_crlf():
    assert parse("a,b\r\nc,d\r\n") == [["a", "b"], ["c", "d"]]


def test_validate():
    assert validate([["a", "b"], ["c"]]) == {"ok": False, "width": 2, "badRows": [1]}
    assert validate([]) == {"ok": True, "width": 0, "badRows": []}


def test_to_csv():
    assert to_csv([["a", "b,c"], ["d", "e"]]) == 'a,"b,c"\nd,e'


def test_delimiter_of():
    assert delimiter_of("a\tb") == "\t"
    assert delimiter_of("a;b") == ";"
    assert delimiter_of("a,b") == ","


def test_fixed_width_and_stats():
    assert fixed_width([["a", "b"], ["c"]]) == [["a", "b"], ["c", ""]]
    assert stats([["a", ""], ["c", "d"]]) == {"rows": 2, "width": 2, "emptyCells": 1}
