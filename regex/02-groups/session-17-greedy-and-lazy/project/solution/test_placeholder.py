"""تست‌های پرکنندهٔ placeholder."""

from placeholder import find_placeholders, fill


def test_find():
    assert find_placeholders("سلام {{name}}، سفارش {{id}} آماده است") == ["name", "id"]
    assert find_placeholders("بدون placeholder") == []


def test_trim():
    assert find_placeholders("{{ name }}") == ["name"]
    assert fill("{{ name }}", {"name": "علی"})["text"] == "علی"


def test_fill_all():
    result = fill("{{a}}-{{b}}", {"a": 1, "b": 2})
    assert result["text"] == "1-2"
    assert result["replaced"] == 2
    assert result["missing"] == []


def test_missing_key():
    result = fill("سلام {{name}}", {})
    assert result["text"] == "سلام {{name}}"
    assert result["missing"] == ["name"]
    assert result["replaced"] == 0


def test_missing_reported_once():
    assert fill("{{x}} {{x}}", {})["missing"] == ["x"]


def test_greedy_trap():
    import re

    assert re.search(r"\{\{(.+)\}\}", "{{a}} و {{b}}").group(1) == "a}} و {{b"
    assert find_placeholders("{{a}} و {{b}}") == ["a", "b"]
