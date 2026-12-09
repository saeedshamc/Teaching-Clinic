"""تست‌های مبدل تاریخ."""

import pytest

from date_converter import ISO, STYLES, convert, convert_all


def test_styles():
    assert convert("2024-07-15", "iso") == "2024-07-15"
    assert convert("2024-07-15", "dmy") == "15/07/2024"
    assert convert("2024-07-15", "mdy") == "07/15/2024"


def test_default_style():
    assert convert("2024-07-15") == "2024-07-15"


def test_trim():
    assert convert("  2024-07-15  ", "dmy") == "15/07/2024"


def test_invalid_date():
    assert convert("2024-7-15", "dmy") is None
    assert convert("2024/07/15", "dmy") is None
    assert convert(None, "dmy") is None


def test_unknown_style():
    with pytest.raises(ValueError):
        convert("2024-07-15", "ymd")


def test_convert_all():
    report = convert_all({"a": "2024-07-15", "b": "2024-7-15"}, "dmy")
    assert report["converted"] == {"a": "15/07/2024"}
    assert report["errors"] == {"b": "تاریخ نامعتبر: 2024-7-15"}
    assert report["succeeded"] == 1
    assert report["failed"] == 1
    assert report["ok"] is False


def test_convert_all_ok():
    report = convert_all({"a": "2024-07-15", "b": "1999-01-01"}, "mdy")
    assert report["ok"] is True
    assert report["succeeded"] == 2


def test_every_style_uses_three_groups():
    for style, template in STYLES.items():
        for ref in (r"\g<1>", r"\g<2>", r"\g<3>"):
            assert ref in template, f"قالب {style} به {ref} نیاز دارد"
    assert ISO.pattern == r"^(\d{4})-(\d{2})-(\d{2})$"
