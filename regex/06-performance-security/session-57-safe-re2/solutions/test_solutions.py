"""تست پاسخ‌های جلسهٔ ۵۷."""

import re

from solutions import (
    can_run_on_re2,
    email_pattern_safe,
    migrate,
    password_pattern_linear,
    password_pattern_unsafe,
    plan,
)


def test_plan():
    result = plan(["^a+$", "(?=x)y", r"(?<y>\d)"])
    assert len(result["re2"]) == 2
    assert len(result["pcre"]) == 1
    assert result["pcre"][0]["unsupported"][0] == "lookahead"


def test_email_is_linear():
    assert can_run_on_re2(email_pattern_safe()) is True
    assert re.search(email_pattern_safe(), "a@b.co") is not None


def test_password_patterns():
    assert can_run_on_re2(password_pattern_unsafe()) is False
    assert can_run_on_re2(password_pattern_linear()) is True


def test_go_source():
    rows = migrate([r"(?<year>\d{4})", "(?=a)b"])
    assert rows[0]["goSource"] == r"(?P<year>\d{4})"
    assert rows[1]["goSource"] is None


def test_migrate_empty():
    assert migrate([]) == []


def test_plan_duplicates():
    assert len(plan(["^a+$", "^a+$"])["re2"]) == 2
