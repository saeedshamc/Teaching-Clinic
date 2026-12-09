"""تست‌های پارسر نسخه."""

import pytest

from semver import compare, parse_version, sort_versions


def test_parse():
    assert parse_version("v1.2.3") == {
        "major": 1,
        "minor": 2,
        "patch": 3,
        "prerelease": None,
    }
    assert parse_version("v1.2.3-beta.4") == {
        "major": 1,
        "minor": 2,
        "patch": 3,
        "prerelease": "beta.4",
    }


@pytest.mark.parametrize("value", ["1.2.3", "v1.2", "v1.2.3-", None])
def test_invalid(value):
    assert parse_version(value) is None


def test_numeric_compare():
    assert compare("v1.2.3", "v1.10.0") == -1
    assert compare("v1.10.0", "v1.2.3") == 1
    assert compare("v2.0.0", "v2.0.0") == 0


def test_prerelease_is_smaller():
    assert compare("v1.2.3-beta.4", "v1.2.3") == -1
    assert compare("v1.2.3", "v1.2.3-beta.4") == 1


def test_compare_raises_on_invalid():
    with pytest.raises(ValueError):
        compare("v1.2.3", "bad")


def test_sort():
    report = sort_versions(["v1.10.0", "v1.2.3", "v1.2.3-beta.4", "bad"])
    assert report["sorted"] == ["v1.2.3-beta.4", "v1.2.3", "v1.10.0"]
    assert report["invalid"] == ["bad"]
    assert report["ok"] is False
