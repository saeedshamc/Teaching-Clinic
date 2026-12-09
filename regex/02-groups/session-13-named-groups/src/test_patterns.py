"""تست‌های الگوهای جلسهٔ ۱۳."""

import re

import pytest

from patterns import CASES, matches, named


@pytest.mark.parametrize("case", CASES, ids=[c["name"] for c in CASES])
def test_positives(case):
    for text in case["positives"]:
        assert matches(case, text) is True, f"{case['pattern']} باید {text!r} را بگیرد"


@pytest.mark.parametrize("case", CASES, ids=[c["name"] for c in CASES])
def test_negatives(case):
    for text in case["negatives"]:
        assert matches(case, text) is False, f"{case['pattern']} نباید {text!r} را بگیرد"


def test_named_groups():
    assert named(CASES[0], "2024-07-15") == {"year": "2024", "month": "07", "day": "15"}
    assert named(CASES[0], "2024-7-15") is None


def test_named_groups_are_numbered_too():
    m = re.search(r"^(?P<year>\d{4})-(?P<month>\d{2})$", "2024-07")
    assert m.groups() == ("2024", "07")
    assert m.group("year") == m.group(1)


def test_optional_named_group_is_none():
    g = named(CASES[4], "09121234567")
    assert g["ext"] is None
    assert "ext" in g
    assert named(CASES[4], "09121234567 ext 22")["ext"] == "22"


def test_nested_named_groups():
    g = named(CASES[3], "2024-07-15")
    assert g == {"year": "2024", "rest": "07-15", "month": "07", "day": "15"}


def test_python_syntax_is_different():
    with pytest.raises(re.error) as excinfo:
        re.compile(r"(?<year>\d{4})")
    assert "unknown extension" in str(excinfo.value)


def test_duplicate_names_in_python():
    with pytest.raises(re.error):
        re.compile(r"(?P<x>a)(?P<x>b)")


def test_replacement_with_named_group():
    out = re.sub(
        r"^(?P<year>\d{4})-(?P<month>\d{2})-(?P<day>\d{2})$",
        r"\g<day>/\g<month>/\g<year>",
        "2024-07-15",
    )
    assert out == "15/07/2024"


def test_lastindex_only_counts_matched_groups():
    m = re.search(r"(?P<x>\d+)(?:-(?P<y>\d+))?", "12")
    assert m.groupdict() == {"x": "12", "y": None}
    assert m.lastindex == 1
