"""تست پاسخ‌های جلسهٔ ۵۸."""

import json

from solutions import (
    analyze,
    error_rate,
    filter_by_kind,
    group_by_program,
    invalid_ip_entries,
    parse_log,
    slowest_by_bytes,
    to_json,
)

LOG = "\n".join(
    [
        '10.0.0.1 - - [x] "GET /a HTTP/1.1" 200 500',
        '999.0.0.2 - - [x] "GET /b HTTP/1.1" 404 10',
        '10.0.0.3 - - [x] "GET /c HTTP/1.1" 500 900',
        "Oct 10 13:59:00 web1 nginx[1]: ERROR boom",
        "Oct 10 14:00:00 web1 cron: INFO done",
    ]
)


def test_filter():
    entries = parse_log(LOG)["entries"]
    assert len(filter_by_kind(entries, "web")) == 3
    assert len(filter_by_kind(entries, "syslog")) == 2


def test_error_rate():
    assert error_rate(parse_log(LOG)["entries"]) == 66.7


def test_slowest():
    entries = parse_log(LOG)["entries"]
    assert slowest_by_bytes(entries, 2) == [{"path": "/c", "bytes": 900}, {"path": "/a", "bytes": 500}]


def test_group_by_program():
    entries = parse_log(LOG)["entries"]
    assert group_by_program(entries) == [{"program": "cron", "count": 1}, {"program": "nginx", "count": 1}]


def test_invalid_ips():
    entries = parse_log(LOG)["entries"]
    assert [entry["ip"] for entry in invalid_ip_entries(entries)] == ["999.0.0.2"]


def test_analyze_and_json():
    result = analyze(LOG)
    assert result["summary"]["web"] == 3
    assert result["invalidIps"] == ["999.0.0.2"]
    assert "خطوط: 5" in result["report"]
    assert len(json.loads(to_json(LOG))["entries"]) == 5
