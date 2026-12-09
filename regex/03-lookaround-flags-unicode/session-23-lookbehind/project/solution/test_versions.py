"""تست پروژهٔ جلسهٔ ۲۳."""

from versions import (
    bump_patch,
    by_prefix,
    compare_versions,
    extract_versions,
    latest_version,
    scoped_version,
)


def test_extract_versions():
    assert extract_versions("pkg@1.2.3 and v4.5.6") == ["1.2.3", "4.5.6"]
    assert extract_versions("no version here") == []
    assert extract_versions("") == []


def test_scoped_version():
    assert scoped_version("@scope/pkg@1.2.3") == "1.2.3"
    assert scoped_version("pkg@1.2.3") == "1.2.3"


def test_scoped_version_missing():
    assert scoped_version("@scope/pkg") is None
    assert scoped_version("v1.2.3") is None


def test_by_prefix():
    assert by_prefix("v1.2.3 v4.5.6", "v") == ["1.2.3", "4.5.6"]
    assert by_prefix("pkg@2.0.0", "at") == ["2.0.0"]


def test_compare_versions():
    assert compare_versions("1.10.0", "1.9.9") > 0
    assert compare_versions("2.0.0", "10.0.0") < 0
    assert compare_versions("1.2.3", "1.2.3") == 0


def test_latest_version():
    assert latest_version(["1.2.3", "1.10.0"]) == "1.10.0"
    assert latest_version(["2.0.0", "10.0.0"]) == "10.0.0"
    assert latest_version([]) is None


def test_bump_patch():
    assert bump_patch("1.2.3") == "1.2.4"
    assert bump_patch("1.2.9") == "1.2.10"
    assert bump_patch("1.2") is None
    assert bump_patch("abc") is None
