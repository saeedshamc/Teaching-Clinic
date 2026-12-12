"""تست‌های جلسهٔ ۵۴."""

from catastrophic import (
    CASES,
    curve,
    has_dot_star_chain,
    has_nested_quantifier,
    has_overlapping_alternation,
    measure,
    risk,
)


def test_patterns_agree():
    assert CASES["nested"].search("aaaa") is not None
    assert CASES["nested"].search("aaab") is None
    assert CASES["alternation"].search("aaaa") is not None
    assert CASES["safeSpaces"].search("a b c") is not None


def test_safe_rewrite_same_result():
    assert CASES["spaces"].search(" a b c") is not None
    assert CASES["spaces"].search("a b c") is None
    assert CASES["safeSpaces"].search("a b c") is not None
    assert CASES["safeSpaces"].search("a b ") is None


def test_measure_returns_number():
    assert measure(CASES["safeNested"], "aaaa") >= 0


def test_curve():
    points = curve(CASES["safeNested"], lambda n: "a" * n + "b", [4, 8])
    assert [p["size"] for p in points] == [4, 8]


def test_nested_detection():
    assert has_nested_quantifier("^(a+)+$") is True
    assert has_nested_quantifier("^a+$") is False


def test_alternation_detection():
    assert has_overlapping_alternation("^(a|aa)+$") is True
    assert has_overlapping_alternation("^(a|b)+$") is False


def test_dot_star_and_risk():
    assert has_dot_star_chain("a.*b.*c") is True
    assert risk("^(a+)+$") == {"risky": True, "reasons": ["nested-quantifier"]}
    assert risk("^a+$") == {"risky": False, "reasons": []}
