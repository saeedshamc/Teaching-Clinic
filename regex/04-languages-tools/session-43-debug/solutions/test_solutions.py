"""تست پاسخ‌های جلسهٔ ۴۳."""

from solutions import (
    compile_error,
    linear_check,
    report,
    risk_score,
    safe_alternatives,
)


def test_compile_error():
    assert compile_error(r"a+") is None
    assert compile_error("a(") is not None
    assert compile_error("*a") is not None


def test_risk_score():
    assert risk_score(r"^(a+)+$") == 2
    assert risk_score(r"^a+$") == 0
    assert risk_score("(a|ab)+") == 1


def test_report():
    result = report(r"^a+$", "aaa")
    assert result["matched"] is True
    assert result["error"] is None
    assert isinstance(result["ms"], float)


def test_safe_alternatives():
    assert safe_alternatives(r"^(a+)+$") == "^a+$"
    assert safe_alternatives("^a+$") == "^a+$"


def test_linear_check():
    assert linear_check("aaa") is True
    assert linear_check("aaab") is False
