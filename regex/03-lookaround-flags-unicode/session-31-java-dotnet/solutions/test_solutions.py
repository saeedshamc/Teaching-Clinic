"""تست پاسخ‌های جلسهٔ ۳۱."""

from solutions import (
    dollar_amounts,
    is_letters,
    is_point,
    parse_date,
    parse_props,
    same_ignore_case,
    strip_comment,
    tag_name,
)


def test_parse_date():
    assert parse_date("2026-12-10") == {"year": "2026", "month": "12", "day": "10"}
    assert parse_date("2026-12") is None


def test_is_point():
    assert is_point("3.14") is True
    assert is_point("3x14") is False


def test_strip_comment():
    assert strip_comment("a=1 # note\nb=2") == "a=1 \nb=2"
    assert strip_comment("a=1") == "a=1"


def test_parse_props():
    assert parse_props("a=1\n# x\nb=2") == [
        {"key": "a", "value": "1"},
        {"key": "b", "value": "2"},
    ]
    assert parse_props("# only") == []


def test_dollar_amounts():
    assert dollar_amounts("$12 and $3") == ["12", "3"]
    assert dollar_amounts("12$") == []


def test_is_letters():
    assert is_letters("سلام") is True
    assert is_letters("a1") is False


def test_same_ignore_case():
    assert same_ignore_case("Hello", "hELLo") is True
    assert same_ignore_case("a.b", "axb") is False


def test_tag_name():
    assert tag_name('<div class="x">') == "div"
    assert tag_name("div") is None
