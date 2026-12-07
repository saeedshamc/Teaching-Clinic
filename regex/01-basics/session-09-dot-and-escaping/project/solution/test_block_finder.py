"""تست پاسخ پروژهٔ جلسهٔ ۹."""

import re
from pathlib import Path

from block_finder import find_blocks, format_report, text_to_pattern

TEXT = (Path(__file__).parent / "sample.txt").read_text(encoding="utf-8")


def test_multiline_block_found_twice():
    block = "BEGIN\nمحتوا (نسخهٔ 1)\nEND"
    result = find_blocks(TEXT, block)
    assert len(result["hits"]) == 2
    assert [h["line"] for h in result["hits"]] == [2, 6]


def test_special_characters_are_literal():
    pattern = text_to_pattern("[x] (y) * .")
    assert re.search(pattern, "[x] (y) * .")
    assert re.search(pattern, "x y z") is None


def test_single_line_block():
    result = find_blocks("a\nچیز دیگری [x]\nb", "[x]")
    assert len(result["hits"]) == 1
    assert result["hits"][0]["line"] == 2


def test_missing_and_empty_block():
    assert find_blocks(TEXT, "ناموجود")["hits"] == []
    assert find_blocks(TEXT, "") == {"pattern": "", "hits": []}


def test_report():
    assert "تعداد رخداد: 1" in format_report("[x]", find_blocks(TEXT, "[x]"))
