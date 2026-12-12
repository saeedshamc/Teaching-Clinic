"""تست‌های جلسهٔ ۵۳."""

import re

from backtracking import CASES, doubling_steps, matches, measure, time_it


def test_simple_pattern():
    assert re.search(r"^a+$", "aaaa") is not None
    assert re.search(r"^a+$", "aaab") is None


def test_slow_pattern_result():
    slow = next(case for case in CASES if case["slow"])
    assert slow["name"] == "^(a+)+$"
    assert re.search(r"^(a+)+$", "aaa") is not None


def test_time_it_returns_number():
    elapsed = time_it(lambda: re.search(r"^a+$", "aaaa"), 100)
    assert isinstance(elapsed, float)
    assert elapsed >= 0


def test_measure_accepts():
    ms = measure(re.compile(r"^a+$"), "aaaa", 10)
    assert 0 <= ms < 1000


def test_doubling_steps():
    steps = doubling_steps(re.compile(r"^a+$"), lambda n: "a" * n + "b", [4, 8])
    assert [step["size"] for step in steps] == [4, 8]
    assert all(isinstance(step["ms"], float) for step in steps)


def test_matches():
    assert matches(re.compile(r"^a+$"), ["a", "b"]) == [True, False]
