"""تست‌های الگوهای جلسهٔ ۱۱."""

import re

import pytest

from patterns import CASES, groups, matches


@pytest.mark.parametrize("case", CASES, ids=[c["name"] for c in CASES])
def test_positives(case):
    for text in case["positives"]:
        assert matches(case, text) is True, f"{case['pattern']} باید {text!r} را بگیرد"


@pytest.mark.parametrize("case", CASES, ids=[c["name"] for c in CASES])
def test_negatives(case):
    for text in case["negatives"]:
        assert matches(case, text) is False, f"{case['pattern']} نباید {text!r} را بگیرد"


def test_date_groups_in_order():
    assert groups(CASES[0], "2024-07-15") == ["2024", "07", "15"]
    assert groups(CASES[0], "2024-7-15") is None


def test_nested_groups_numbered_outside_in():
    assert groups(CASES[3], "2024-07-15") == ["2024-07", "2024", "07", "15"]


def test_repeated_group_keeps_last_match():
    assert groups(CASES[6], "123456789") == ["789"]
    assert groups(CASES[6], "123456") == ["456"]


def test_optional_group_is_none():
    m = re.search(r"^(\d{3})-?(\d{3})?$", "123")
    assert m.groups() == ("123", None)


def test_replace_with_backreference():
    # در Python جایگزینی با \\g<1> است، نه $1.
    out = re.sub(r"^(\d{4})-(\d{2})-(\d{2})$", r"\g<3>/\g<2>/\g<1>", "2024-07-15")
    assert out == "15/07/2024"


def test_key_value_groups():
    assert groups(CASES[5], "path=/a=b") == ["path", "/a=b"]
    assert groups(CASES[5], "user=") is None


def test_unanchored_pattern_leaks():
    # بدون ^...$ گروه‌ها از وسط متن هم گرفته می‌شوند.
    m = re.search(r"(\d{4})-(\d{2})-(\d{2})", "شماره: 2024-07-15 (داخلی ۳)")
    assert m.group(1) == "2024"
    assert re.search(r"^(\d{4})-(\d{2})-(\d{2})$", "شماره: 2024-07-15 (داخلی ۳)") is None
