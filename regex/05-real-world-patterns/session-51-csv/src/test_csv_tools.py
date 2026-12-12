"""تست‌های جلسهٔ ۵۱."""

from csv_tools import column_counts, is_quoted, quote_field, split_csv, split_tsv, to_csv_line


def test_simple_fields():
    assert split_csv("a,b,c") == ["a", "b", "c"]


def test_quoted_comma():
    assert split_csv('a,"b,c",d') == ["a", "b,c", "d"]


def test_doubled_quotes():
    assert split_csv('a,"say ""hi""",b') == ["a", 'say "hi"', "b"]


def test_empty_fields():
    assert split_csv("a,,c") == ["a", "", "c"]
    assert split_csv("a,b,") == ["a", "b", ""]
    assert split_csv("") == [""]


def test_tsv():
    assert split_tsv("a\tb c\td") == ["a", "b c", "d"]


def test_quote_field():
    assert quote_field("plain") == "plain"
    assert quote_field("a,b") == '"a,b"'
    assert quote_field('say "hi"') == '"say ""hi"""'


def test_to_csv_line():
    assert to_csv_line(["a", "b,c", "d"]) == 'a,"b,c",d'


def test_is_quoted():
    assert is_quoted('"a,b"') is True
    assert is_quoted("a,b") is False


def test_column_counts():
    assert column_counts(["a,b", "a,b,c"]) == [2, 3]


def test_unbalanced_quote():
    assert split_csv('a,"b,c') == ["a", '"b', "c"]


def test_quote_in_middle():
    fields = split_csv('a,b"c,d')
    assert fields == ["a", 'b"c', "d"]


def test_single_field():
    assert split_csv("abc") == ["abc"]


def test_only_commas():
    assert split_csv(",,") == ["", "", ""]


def test_trailing_space_kept():
    assert split_csv("a, b") == ["a", " b"]
