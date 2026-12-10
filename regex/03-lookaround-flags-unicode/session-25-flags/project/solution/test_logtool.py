"""تست پروژهٔ جلسهٔ ۲۵."""

from logtool import (
    count_level,
    count_lines,
    first_level_line,
    has_message,
    is_iso_date,
    one_code_point,
)

LOG = "Info: start\nError: disk full\nERROR: again\nWarn: low\n"


def test_count_level():
    assert count_level(LOG, "error") == 2
    assert count_level(LOG, "Info") == 1
    assert count_level(LOG, "debug") == 0


def test_count_level_escapes_text():
    assert count_level("a.b: x\naXb: y", "a.b") == 1


def test_count_level_rejects_empty():
    assert count_level(LOG, "") == 0


def test_first_level_line():
    assert first_level_line(LOG, "error") == "Error: disk full"
    assert first_level_line(LOG, "warn") == "Warn: low"
    assert first_level_line(LOG, "debug") is None


def test_has_message():
    assert has_message(LOG, "DISK") is True
    assert has_message(LOG, "network") is False
    assert has_message(LOG, "") is False


def test_is_iso_date():
    assert is_iso_date("2026-12-10") is True
    assert is_iso_date("2026-12-1") is False
    assert is_iso_date("10/12/2026") is False


def test_one_code_point():
    assert one_code_point("😀") is True
    assert one_code_point("a") is True
    assert one_code_point("ab") is False


def test_count_lines():
    assert count_lines(LOG) == 4
    assert count_lines("a\n\nb") == 2
    assert count_lines("") == 0
