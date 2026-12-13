"""تست‌های پروژهٔ ۰۲."""

import pytest

from logquery import compile_query, parse_line, parse_log, search

LOG = "\n".join(
    [
        '2024-05-01T10:00:00Z level=info status=200 msg="started ok"',
        '2024-05-01T10:00:01Z level=error status=500 msg="db timeout after 3s"',
        '2024-05-01T10:00:02Z level=warn status=429 msg="rate limit, retry"',
        '2024-05-01T10:00:03Z level=error status=503 msg="cache miss timeout"',
    ]
)


def test_parse_line():
    assert parse_line('2024-05-01T10:00:01Z level=error status=500 msg="db timeout"') == {
        "time": "2024-05-01T10:00:01Z",
        "level": "error",
        "status": 500,
        "msg": "db timeout",
    }


def test_escaped_quotes():
    record = parse_line('2024-05-01T10:00:00Z level=info status=200 msg="say \\"hi\\" now"')
    assert record["msg"] == 'say "hi" now'


def test_bad_lines():
    with pytest.raises(SyntaxError, match="bad log line"):
        parse_line('level=error status=500 msg="x"')
    with pytest.raises(SyntaxError, match="bad log line"):
        parse_line('t level=error status=50 msg="x"')


def test_parse_log_skips_blank_and_comment():
    assert len(parse_log("# note\n\n" + LOG.split("\n")[0] + "\n")) == 1


def test_equality():
    assert len(search(parse_log(LOG), "level=error")) == 2
    assert len(search(parse_log(LOG), "level=ERROR")) == 2


def test_regex_term():
    hits = search(parse_log(LOG), "msg~timeout")
    assert [r["status"] for r in hits] == [500, 503]


def test_numeric_terms():
    assert [r["status"] for r in search(parse_log(LOG), "status>=500")] == [500, 503]
    assert [r["status"] for r in search(parse_log(LOG), "status<429")] == [200]


def test_negation():
    hits = search(parse_log(LOG), "level=error -msg~cache")
    assert [r["status"] for r in hits] == [500]


def test_combined():
    assert len(search(parse_log(LOG), "level~err status>501")) == 1


def test_bad_queries():
    with pytest.raises(SyntaxError, match="empty query"):
        compile_query("")
    with pytest.raises(SyntaxError, match="unknown field"):
        compile_query("color=red")
    with pytest.raises(SyntaxError, match="bad term"):
        compile_query("level")
    with pytest.raises(SyntaxError, match="bad number"):
        compile_query("status>=abc")
    with pytest.raises(SyntaxError, match="bad pattern"):
        compile_query("msg~[")


def test_terms_attribute():
    assert compile_query("level=error status>500").terms == ["level=error", "status>500"]
