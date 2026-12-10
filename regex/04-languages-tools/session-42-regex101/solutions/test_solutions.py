"""تست پاسخ‌های جلسهٔ ۴۲."""

from solutions import explain, features, support_table, summary


def test_explain():
    assert len(explain(r"^\d+$")) == 4


def test_summary():
    assert summary(r"^\d+$")["counts"] == {"anchor": 2, "class": 1, "quantifier": 1}


def test_features():
    assert features(r"(?P<w>[a-z]+)") == ["class", "group", "group-close", "quantifier"]


def test_support_table():
    table = support_table({"lookahead": r"a(?=b)", "possessive": "a++", "verbose": r"(?x) a"})
    assert table == {"lookahead": True, "possessive": True, "verbose": True}
