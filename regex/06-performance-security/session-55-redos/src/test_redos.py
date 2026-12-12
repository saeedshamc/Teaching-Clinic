"""تست‌های جلسهٔ ۵۵."""

import re

from redos import (
    UNSAFE_SAMPLES,
    attack_inputs,
    defense_report,
    guard_input,
    looks_risky,
    safe_match,
    verdict,
)


def test_looks_risky():
    assert looks_risky("^(a+)+$") is True
    assert looks_risky(r"^\d{3}-\d{4}$") is False


def test_guard_input():
    assert guard_input("abc") == {"allowed": True, "reason": ""}
    assert guard_input("") == {"allowed": False, "reason": "empty"}
    assert guard_input("a" * 600) == {"allowed": False, "reason": "too-long"}


def test_safe_match_allowed():
    result = safe_match(re.compile(r"^\d+$"), "123")
    assert result["matched"] is True
    assert result["blocked"] is False


def test_safe_match_blocks_long():
    result = safe_match(re.compile(r"^(a+)+$"), "a" * 600)
    assert result["blocked"] is True
    assert result["reason"] == "too-long"


def test_attack_inputs():
    inputs = attack_inputs(8)
    assert len(inputs) == 3
    assert all(isinstance(value, str) for value in inputs)


def test_defense_report():
    rows = defense_report(re.compile(r"^a+$"), ["aaa", "a" * 600])
    assert [row["reason"] for row in rows] == ["", "too-long"]


def test_verdict_and_samples():
    assert verdict([{"blocked": False, "reason": ""}]) == "safe"
    assert verdict([{"blocked": True, "reason": "too-long"}]) == "blocked"
    assert len([item for item in UNSAFE_SAMPLES if item["risky"]]) == 2
