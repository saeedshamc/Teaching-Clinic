"""تست توضیح‌دهندهٔ الگو جلسهٔ ۴۲."""

import re

from explain import SUPPORT_PROBES, explain, flavor_support, python_support_table, summary


def test_tokens_simple():
    assert explain(r"^\d+$") == [
        {"type": "anchor", "value": "^"},
        {"type": "class", "value": r"\d"},
        {"type": "quantifier", "value": "+"},
        {"type": "anchor", "value": "$"},
    ]


def test_named_group():
    tokens = explain(r"(?P<w>[a-z]+)")
    assert [t["type"] for t in tokens] == ["group", "class", "quantifier", "group-close"]
    assert tokens[0]["value"] == "(?P<w>"
    assert tokens[3]["value"] == ")"


def test_possessive_quantifier():
    assert explain("a++") == [
        {"type": "literal", "value": "a"},
        {"type": "quantifier", "value": "++"},
    ]


def test_summary():
    assert summary(r"^\d+$") == {"tokens": 4, "counts": {"anchor": 2, "class": 1, "quantifier": 1}}


def test_flavor_support_python():
    assert flavor_support(SUPPORT_PROBES["lookbehind"])["python"] is True
    assert flavor_support(SUPPORT_PROBES["named"])["python"] is True


def test_python_support_table():
    table = python_support_table()
    assert table["possessive"] is True
    assert table["atomic"] is True
    assert table["inline_verbose"] is True


def test_python_digit_matches_persian():
    assert re.search(r"\d", "۱۲۳") is not None
