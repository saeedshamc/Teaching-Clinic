"""تست‌های جلسهٔ ۵۸."""

from logtool import count_by, parse_line, parse_log, report, summarize, to_csv

LOG = "\n".join(
    [
        '10.0.0.1 - - [10/Oct/2024:13:55:36 +0330] "GET /a HTTP/1.1" 200 100 "-" "curl/8"',
        '10.0.0.1 - - [10/Oct/2024:13:56:00 +0330] "GET /a HTTP/1.1" 200 50 "-" "curl/8"',
        '10.0.0.2 - - [10/Oct/2024:13:57:00 +0330] "POST /b HTTP/1.1" 404 10 "-" "curl/8"',
        '10.0.0.3 - - [10/Oct/2024:13:58:00 +0330] "GET /c HTTP/1.1" 500 20 "-" "curl/8"',
        "Oct 10 13:59:00 web1 nginx[12]: ERROR upstream timeout",
        "garbage",
    ]
)


def test_parse_web():
    entry = parse_line('10.0.0.1 - - [x] "GET /a HTTP/1.1" 200 100')
    assert entry["kind"] == "web"
    assert entry["validIp"] is True
    assert entry["status"] == 200


def test_invalid_ip():
    entry = parse_line('999.0.0.1 - - [x] "GET /a HTTP/1.1" 200 100')
    assert entry["kind"] == "web"
    assert entry["validIp"] is False


def test_errors():
    assert parse_line("") == {"kind": "error", "reason": "empty"}
    assert parse_line("garbage") == {"kind": "error", "reason": "unparsed"}
    assert parse_line("a" * 9000)["reason"] == "too-long"


def test_parse_log():
    result = parse_log(LOG)
    assert len(result["entries"]) == 5
    assert result["errors"] == [{"line": 6, "reason": "unparsed", "text": "garbage"}]


def test_summarize():
    stats = summarize(parse_log(LOG)["entries"])
    assert stats["web"] == 4
    assert stats["syslog"] == 1
    assert stats["status"] == {"ok": 2, "client": 1, "server": 1}
    assert stats["bytes"] == 180
    assert stats["topPaths"][0] == {"path": "/a", "count": 2}
    assert stats["topIps"][0] == {"ip": "10.0.0.1", "count": 2}
    assert stats["levels"] == [{"level": "ERROR", "count": 1}]


def test_csv():
    csv_text = to_csv(parse_log(LOG)["entries"])
    assert len(csv_text.split("\n")) == 6
    assert csv_text.startswith("kind,time,value,status,bytes")


def test_report_and_count():
    body = report(parse_log(LOG))
    assert "خطوط: 5" in body
    assert "4xx=1" in body
    assert count_by(["a", "b", "a"]) == [("a", 2), ("b", 1)]
