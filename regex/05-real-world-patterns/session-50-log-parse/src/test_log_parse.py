"""تست‌های جلسهٔ ۵۰."""

from log_parse import level_of, parse_nginx, parse_syslog, summarize

COMBINED = '127.0.0.1 - - [10/Oct/2024:13:55:36 +0330] "GET /index.html HTTP/1.1" 200 1043 "-" "Mozilla/5.0"'
COMMON = '10.0.0.5 - - [10/Oct/2024:13:55:36 +0330] "POST /api/login HTTP/1.1" 401 -'


def test_combined_line():
    entry = parse_nginx(COMBINED)
    assert entry["ip"] == "127.0.0.1"
    assert entry["method"] == "GET"
    assert entry["path"] == "/index.html"
    assert entry["version"] == "1.1"
    assert entry["status"] == 200
    assert entry["bytes"] == 1043
    assert entry["agent"] == "Mozilla/5.0"
    assert entry["ok"] is True


def test_line_without_agent():
    entry = parse_nginx(COMMON)
    assert entry["status"] == 401
    assert entry["bytes"] == 0
    assert entry["agent"] == ""
    assert entry["ok"] is False


def test_invalid_line():
    for line in ["", "hello world", '1.2.3.4 - - "GET / HTTP/1.1" 200 1']:
        assert parse_nginx(line) is None, line


def test_query_string_kept():
    line = '1.2.3.4 - - [x] "GET /s?q=1 HTTP/1.1" 200 5'
    assert parse_nginx(line)["path"] == "/s?q=1"


def test_line_without_version_part():
    entry = parse_nginx('1.2.3.4 - - [x] "GET /a" 200 5')
    assert entry["version"] == ""
    assert entry["path"] == "/a"


def test_bare_http_token_is_rejected():
    assert parse_nginx('1.2.3.4 - - [x] "GET /a HTTP" 200 5') is None


def test_status_out_of_range_still_parses():
    assert parse_nginx('1.2.3.4 - - [x] "GET / HTTP/1.1" 999 5')["status"] == 999


def test_syslog():
    entry = parse_syslog("Oct 10 13:55:36 web1 nginx[1234]: ERROR upstream timeout")
    assert entry["host"] == "web1"
    assert entry["program"] == "nginx"
    assert entry["pid"] == 1234
    assert entry["level"] == "ERROR"


def test_syslog_without_pid():
    entry = parse_syslog("Oct 10 13:55:36 web1 cron: INFO job done")
    assert entry["pid"] is None
    assert entry["level"] == "INFO"


def test_syslog_invalid():
    assert parse_syslog("not a syslog line") is None


def test_level_of():
    assert level_of("WARN disk almost full") == "WARN"
    assert level_of("all good") == ""


def test_summarize():
    assert summarize([COMBINED, COMMON, "garbage", '10.0.0.6 - - [x] "GET / HTTP/1.1" 500 0']) == {
        "total": 4,
        "ok": 1,
        "clientError": 1,
        "serverError": 1,
        "unparsed": 1,
    }


def test_empty_referer():
    assert parse_nginx(COMBINED)["referer"] == "-"


def test_bytes_dash_means_zero():
    assert parse_nginx(COMMON)["bytes"] == 0


def test_path_with_space_is_rejected():
    line = '1.2.3.4 - - [x] "GET /a b HTTP/1.1" 200 5'
    assert parse_nginx(line) is None
