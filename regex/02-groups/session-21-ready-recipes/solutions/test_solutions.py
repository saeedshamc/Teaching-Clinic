"""تست پاسخ‌های جلسهٔ ۲۱."""

import re

from solutions import (
    count_words,
    find_quoted,
    first_bold_content,
    parse_key_value,
    remove_blank_lines,
    split_csv,
    strip_comments,
    trim_text,
)


def test_trim():
    assert trim_text("  a  ") == "a"
    assert trim_text("\n\t a ") == "a"
    assert trim_text("") == ""


def test_split_csv():
    assert split_csv("a, b ,c") == ["a", "b", "c"]
    assert split_csv("a,,b") == ["a", "", "b"]


def test_parse_key_value():
    assert parse_key_value("key = value  ") == {"key": "key", "value": "value"}
    assert parse_key_value("a=1") == {"key": "a", "value": "1"}
    assert parse_key_value("1a=2") is None
    assert parse_key_value("=1") is None


def test_find_quoted():
    assert find_quoted('say "hi" and "bye"') == ["hi", "bye"]
    assert find_quoted("none") == []
    assert find_quoted('""') == [""]


def test_strip_comments():
    assert strip_comments("# top\nkey = value  # note\n\nother = 2") == [
        "key = value",
        "other = 2",
    ]
    assert strip_comments("a = 1") == ["a = 1"]


def test_remove_blank_lines():
    assert remove_blank_lines("a\n\n  \nb") == ["a", "b"]


def test_count_words():
    assert count_words("one two  three") == 3
    assert count_words("") == 0


def test_first_bold_content():
    assert first_bold_content("<b>x</b><b>y</b>") == "x"
    assert first_bold_content("<b>a<b>b</b>") == "b"
    assert first_bold_content("none") is None


def test_greedy_version_is_wrong():
    assert re.search(r"<b>(.*)</b>", "<b>x</b><b>y</b>").group(1) == "x</b><b>y"
