"""تست‌های جلسهٔ ۵۶."""

import re

from optimize import PAIRS, compare, measure, same_result, table


def test_pairs_agree():
    for pair in PAIRS:
        slow_hit = pair["slow"].search(pair["input"]) is not None
        fast_hit = pair["fast"].search(pair["input"]) is not None
        assert slow_hit == fast_hit, pair["name"]


def test_same_result():
    assert same_result(re.compile(r"<.*?>"), re.compile(r"<[^>]*>"), ["<a>", "x", "<b>c</b>"]) is True


def test_same_result_diff():
    assert same_result(re.compile(r"^a"), re.compile(r"^b"), ["abc"]) is False


def test_measure():
    ms = measure(re.compile(r"^a+$"), "aaa", 10)
    assert isinstance(ms, float)
    assert ms >= 0


def test_compare():
    row = compare(PAIRS[0], 10)
    assert row["name"] == "گروه بی‌نام"
    assert row["same"] is True


def test_table():
    rows = table(PAIRS[:2])
    assert len(rows) == 2
    assert all(row["same"] for row in rows)


def test_possessive_supported():
    assert re.search(r"^a++$", "aaa") is not None
    assert re.search(r"^(?>a+)b$", "aaab") is not None
