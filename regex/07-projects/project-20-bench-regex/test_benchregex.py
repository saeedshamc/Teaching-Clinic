"""تست‌های پروژهٔ ۲۰: سنجش هزینهٔ الگو."""

import pytest

from benchregex import benchmark, compare, scaling


def test_benchmark_shape():
    result = benchmark("\\d+", "a1 b22 c333", iterations=10)
    assert result["pattern"] == "\\d+"
    assert result["iterations"] == 10
    assert result["matchCount"] == 3
    assert result["totalMs"] >= 0
    assert result["usPerCall"] >= 0


def test_default_iterations():
    assert benchmark("a", "aaa")["iterations"] == 1000


def test_no_match_count():
    assert benchmark("zzz", "abc", iterations=5)["matchCount"] == 0


def test_case_flag_affects_count():
    text = "ERROR error"
    sensitive = benchmark("ERROR", text, iterations=5)
    insensitive = benchmark("ERROR", text, iterations=5, flags="i")
    assert sensitive["matchCount"] == 1
    assert insensitive["matchCount"] == 2
    assert insensitive["flags"] == "i"


def test_invalid_iterations():
    with pytest.raises(ValueError, match="positive integer"):
        benchmark("a", "a", iterations=0)
    with pytest.raises(ValueError, match="positive integer"):
        benchmark("a", "a", iterations=1.5)


def test_bad_pattern():
    with pytest.raises(SyntaxError, match="bad pattern"):
        benchmark("([", "a")


def test_non_string_input():
    assert benchmark("12", 12345, iterations=5)["matchCount"] == 1


def test_compare_sorted():
    results = compare(["zzz", "a", "[0-9]+"], "a1 a2 a3", iterations=50)
    assert len(results) == 3
    for previous, current in zip(results, results[1:]):
        assert previous["usPerCall"] <= current["usPerCall"]


def test_compare_empty():
    assert compare([], "abc") == []


def test_scaling_rows():
    rows = scaling("a+b", lambda size: "a" * size + "b", [5, 50, 500], iterations=5)
    assert [row["size"] for row in rows] == [5, 50, 500]
    for row in rows:
        assert row["matchCount"] == 1
        assert row["usPerCall"] >= 0


def test_scaling_empty_sizes():
    assert scaling("a", lambda size: "a", []) == []


def test_scaling_no_match():
    rows = scaling("^z+$", lambda size: "a" * size, [10], iterations=5)
    assert rows[0]["matchCount"] == 0


def test_compiled_pattern_accepted():
    import re

    result = benchmark(re.compile("a+"), "aaa", iterations=5)
    assert result["matchCount"] == 1
    assert result["pattern"] == "a+"
