"""تست پاسخ پروژهٔ جلسهٔ ۲."""

from setup_check import build_report, parse_version, version_at_least


def test_version_compare():
    assert version_at_least("v24.20.0", "18.0.0")
    assert not version_at_least("v16.0.0", "18.0.0")
    assert parse_version("Python 3.14.2") == [3, 14, 2]


def test_report_ok():
    text, failed = build_report(
        {
            "node": "v24.20.0",
            "python": "Python 3.14.2",
            "git": "git version 2.47.0.windows.2",
        }
    )
    assert failed == 0
    assert "همه‌چیز آماده است" in text


def test_report_missing():
    text, failed = build_report({"node": "v24.20.0", "python": None, "git": None})
    assert failed == 2
    assert "python: نصب نشده یا در PATH نیست ✗" in text


def test_report_old():
    text, failed = build_report(
        {"node": "v12.22.0", "python": "Python 3.14.2", "git": "git version 2.47.0"}
    )
    assert failed == 1
    assert "✗ (حداقل 18.0.0)" in text
