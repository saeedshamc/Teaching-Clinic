"""تست پاسخ‌های جلسهٔ ۵۰."""

from solutions import error_rate, parse_any, status_class, top_paths

A = '1.2.3.4 - - [x] "GET /a HTTP/1.1" 200 10'
C = '1.2.3.6 - - [x] "GET /b HTTP/1.1" 500 10'


def test_parse_any_web():
    r = parse_any(A)
    assert r["kind"] == "web"
    assert r["entry"]["path"] == "/a"


def test_parse_any_syslog():
    r = parse_any("Oct 10 13:55:36 web1 cron: INFO done")
    assert r["kind"] == "syslog"
    assert r["entry"]["program"] == "cron"


def test_parse_any_invalid():
    assert parse_any("garbage") is None


def test_status_class():
    assert status_class(204) == "2xx"
    assert status_class(503) == "5xx"


def test_top_paths():
    entries = [{"path": "/a"}, {"path": "/a"}, {"path": "/b"}]
    assert top_paths(entries, 1) == [{"path": "/a", "count": 2}]


def test_error_rate():
    assert error_rate([A, C]) == 50.0
    assert error_rate(["garbage"]) == 0
