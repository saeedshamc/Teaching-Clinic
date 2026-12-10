"""تست ابزارهای دیباگ جلسهٔ ۴۳."""

import re

import pytest

from debug import (
    compile_error,
    diagnose,
    linear_check,
    measure,
    risk_score,
    risky_check,
)


def test_compile_error_ok():
    assert compile_error(r"a+b") is None


def test_compile_error_bad_group():
    assert compile_error("a(") is not None


def test_compile_error_bad_quantifier():
    assert compile_error("*a") is not None


def test_compile_error_bad_flag():
    assert compile_error("a", re.IGNORECASE) is None


def test_risk_score():
    assert risk_score(r"^(a+)+$") == 2
    assert risk_score(r"^a+$") == 0
    assert risk_score("(a|ab)+") == 1


def test_measure():
    ms = measure(lambda: linear_check("aaa"))
    assert isinstance(ms, float)
    assert ms >= 0


def test_checks():
    assert linear_check("aaa") is True
    assert linear_check("aaab") is False
    assert risky_check("aaa") is True
    assert risky_check("aaab") is False


def test_diagnose():
    assert diagnose(r"^(a+)+$") == {
        "pattern": r"^(a+)+$",
        "error": None,
        "flatten": True,
        "alternatives": False,
        "risk": 2,
    }
