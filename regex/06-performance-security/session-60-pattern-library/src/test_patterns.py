"""تست‌های جلسهٔ ۶۰."""

from patterns import LIBRARY, describe, get, ids, self_test, validate, validate_all


def test_every_pattern_has_examples():
    for entry in LIBRARY:
        assert entry["good"], entry["id"]
        assert entry["bad"], entry["id"]


def test_self_test_passes():
    rows = self_test()
    assert len(rows) == 8
    for row in rows:
        assert row["failures"] == [], row["id"]
        assert row["ok"] is True, row["id"]


def test_validate():
    assert validate("email", "a@b.co")["ok"] is True
    assert validate("email", "nope") == {"ok": False, "reason": "format"}
    assert validate("nope", "x") == {"ok": False, "reason": "unknown-pattern"}
    assert validate("email", "a" * 2000) == {"ok": False, "reason": "too-long"}


def test_ids_unique():
    listed = ids()
    assert len(set(listed)) == len(listed)


def test_get_and_describe():
    assert get("ipv4")["id"] == "ipv4"
    assert get("x") is None
    assert "UUID" in describe("uuid")


def test_validate_all():
    result = validate_all({"email": "a@b.co", "slug": "Bad Slug"})
    assert result["email"]["ok"] is True
    assert result["slug"]["ok"] is False
