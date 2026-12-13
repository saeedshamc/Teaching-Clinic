"""تست‌های پروژهٔ ۰۵."""

import pytest

from greplite import grep, make_pattern, plan

TEXT = "\n".join(
    [
        "level=info started",
        "level=warn slow 1200ms",
        "level=error db timeout",
        "level=info cached",
        "level=error cache miss",
    ]
)


def test_plain_match():
    assert grep(TEXT, "error") == "level=error db timeout\nlevel=error cache miss"


def test_numbers():
    assert grep(TEXT, "error", numbers=True) == "3:level=error db timeout\n5:level=error cache miss"


def test_count():
    assert grep(TEXT, "level=info", count=True) == "2"
    assert grep(TEXT, "nothing", count=True) == "0"


def test_invert():
    out = grep(TEXT, "level=info", invert=True)
    assert len(out.split("\n")) == 3
    assert "level=info" not in out


def test_ignore_case():
    assert grep(TEXT, "ERROR", count=True) == "0"
    assert grep(TEXT, "ERROR", count=True, ignore_case=True) == "2"


def test_fixed_string():
    assert grep("a.b\naxb", "a.b", fixed=True) == "a.b"
    assert grep("a.b\naxb", "a.b", count=True) == "2"


def test_context():
    out = grep(TEXT, "timeout", numbers=True, before=1, after=1)
    assert out == "\n".join(["2-level=warn slow 1200ms", "3:level=error db timeout", "4-level=info cached"])


def test_context_without_numbers():
    assert grep(TEXT, "cached", before=1) == "-level=error db timeout\nlevel=info cached"


def test_bad_pattern():
    with pytest.raises(SyntaxError, match="bad pattern"):
        grep(TEXT, "([")


def test_empty_pattern_matches_all():
    assert grep(TEXT, "", count=True) == "5"


def test_no_hits():
    assert grep(TEXT, "zzz") == ""


def test_plan():
    lines = TEXT.split("\n")
    assert plan(lines, make_pattern("error")) == [2, 4]
