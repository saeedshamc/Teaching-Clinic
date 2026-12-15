"""تست‌های پروژهٔ ۱۹: بازرس regex."""

from lintregex import lint_pattern


def rules(issues):
    return [issue["rule"] for issue in issues]


def test_clean_pattern():
    assert lint_pattern("^[a-z]+$") == []


def test_syntax_error_first():
    issues = lint_pattern("([a-z")
    assert len(issues) == 1
    assert issues[0]["rule"] == "syntax"
    assert "invalid regex" in issues[0]["message"]


def test_nested_quantifier():
    issues = lint_pattern("^([a-z]+)+$")
    assert rules(issues) == ["nested-quantifier"]


def test_nested_star():
    assert "nested-quantifier" in rules(lint_pattern("^(?:a*)*$"))


def test_group_without_inner_quantifier():
    assert "nested-quantifier" not in rules(lint_pattern("^(ab)+$"))


def test_unanchored():
    assert "unanchored" in rules(lint_pattern("\\d+\\.\\d+"))


def test_dot_any():
    assert rules(lint_pattern("^a.b$")) == ["dot-any"]


def test_dot_in_class_ok():
    assert lint_pattern("^[a.]b$") == []


def test_escaped_dot_ok():
    assert lint_pattern("^a\\.b$") == []


def test_duplicate_class_char():
    issues = lint_pattern("^[aab]+$")
    assert rules(issues) == ["duplicate-class-char"]
    assert '"a"' in issues[0]["message"]


def test_range_not_duplicate():
    assert lint_pattern("^[a-z]+$") == []


def test_class_edge_brackets():
    assert lint_pattern("^[^]a]$") == []
    assert lint_pattern("^[]a]$") == []


def test_bad_brace():
    assert rules(lint_pattern("^[a-z]{2,4}{x$")) == ["bad-brace"]


def test_valid_brace():
    assert lint_pattern("^[a-z]{2,4}$") == []
    assert lint_pattern("^[a-z]{3}$") == []


def test_multiple_issues():
    issues = lint_pattern("(a+)+.b")
    assert rules(issues) == ["nested-quantifier", "unanchored", "dot-any"]


def test_escaped_dot_in_class():
    assert lint_pattern("^[a-z0-9\\.]+$") == []


def test_empty_pattern():
    assert rules(lint_pattern("")) == ["unanchored"]
