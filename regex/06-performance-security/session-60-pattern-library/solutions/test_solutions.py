"""تست پاسخ‌های جلسهٔ ۶۰."""

import re

from solutions import (
    add_pattern,
    check_health,
    is_valid_entry,
    remove_pattern,
    to_markdown,
    validate_with,
)

BASE = [
    {
        "id": "slug",
        "pattern": re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*\Z"),
        "description": "نامک",
        "good": ["a-b"],
        "bad": ["A-b"],
    }
]

PIN = {
    "id": "pin",
    "pattern": re.compile(r"^[0-9]{4}\Z"),
    "description": "چهار رقم",
    "good": ["1234"],
    "bad": ["123", "abcd"],
}


def test_add_pattern_ok():
    result = add_pattern(BASE, PIN)
    assert result["ok"] is True
    assert len(result["library"]) == 2
    assert len(BASE) == 1


def test_add_pattern_invalid_and_duplicate():
    assert add_pattern(BASE, {"id": "x"})["reason"] == "invalid-entry"
    assert add_pattern(BASE, {**PIN, "bad": []})["reason"] == "invalid-entry"
    assert add_pattern(BASE, {**PIN, "id": "slug"})["reason"] == "duplicate-id"


def test_add_pattern_rejects_bad_examples():
    result = add_pattern(BASE, {**PIN, "pattern": re.compile(r"^[0-9]{3}\Z")})
    assert result["reason"] == "examples-fail"
    assert result["failures"] == ["good:1234", "bad:123"]


def test_remove_pattern():
    result = remove_pattern([*BASE, PIN], "slug")
    assert [entry["id"] for entry in result] == ["pin"]


def test_check_health():
    assert check_health(BASE) == {"total": 1, "ok": True, "failing": []}
    broken = [*BASE, {**PIN, "pattern": re.compile(r"^[0-9]{3}\Z")}]
    assert check_health(broken)["failing"] == ["pin"]
    assert check_health(broken)["ok"] is False


def test_to_markdown():
    md = to_markdown(BASE)
    assert md.split("\n")[0] == "| id | description | pattern |"
    assert "| `slug` | نامک | `^[a-z0-9]+(?:-[a-z0-9]+)*\\Z` |" in md


def test_validate_with():
    assert validate_with(BASE, "slug", "a-b")["ok"] is True
    assert validate_with(BASE, "slug", "A-b")["reason"] == "format"
    assert validate_with(BASE, "nope", "x")["reason"] == "unknown-pattern"
    assert validate_with(BASE, "slug", "a" * 2000)["reason"] == "too-long"


def test_is_valid_entry():
    assert is_valid_entry(BASE[0]) is True
    assert is_valid_entry(None) is False
    assert is_valid_entry({**PIN, "pattern": "^x$"}) is False
