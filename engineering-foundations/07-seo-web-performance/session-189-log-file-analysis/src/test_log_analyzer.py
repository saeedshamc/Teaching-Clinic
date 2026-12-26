import sys, os, json; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from log_analyzer import *

def test_parse_combined_log():
    line = '192.168.1.1 - - [10/Oct/2024:13:55:36 +0000] "GET /page HTTP/1.1" 200 1234 "https://google.com" "Mozilla/5.0 (compatible; Googlebot/2.1)"'
    entry = LogParser.parse_combined_log(line)
    assert entry is not None
    assert entry.ip == "192.168.1.1"
    assert entry.method == "GET"
    assert entry.path == "/page"
    assert entry.status == 200
    assert entry.is_googlebot is True

def test_parse_json_log():
    line = '{"remote_addr":"10.0.0.1","time":"2024-10-10T13:55:36Z","method":"GET","uri":"/test","status":200,"bytes_sent":500,"http_user_agent":"Mozilla/5.0"}'
    entry = LogParser.parse_json_log(line)
    assert entry is not None
    assert entry.ip == "10.0.0.1"
    assert entry.path == "/test"
    assert entry.status == 200

def test_log_entry_properties():
    entry = LogEntry(ip="1.1.1.1", timestamp="2024-01-01", method="GET", path="/test", status=404, user_agent="Googlebot")
    assert entry.is_404 is True
    assert entry.is_error is True
    assert entry.is_bot is True
    assert entry.is_googlebot is True

def test_analyze_crawl_patterns():
    entries = [
        LogEntry(ip="1.1.1.1", timestamp="t1", method="GET", path="/page1", status=200, user_agent="Googlebot"),
        LogEntry(ip="2.2.2.2", timestamp="t2", method="GET", path="/page2", status=200, user_agent="Googlebot"),
        LogEntry(ip="3.3.3.3", timestamp="t3", method="GET", path="/page1", status=404, user_agent="Bingbot"),
        LogEntry(ip="4.4.4.4", timestamp="t4", method="GET", path="/page3", status=200, user_agent="Mozilla/5.0"),
    ]
    result = LogAnalyzer.analyze_crawl_patterns(entries)
    assert result["total_requests"] == 4
    assert result["bot_requests"] == 3
    assert result["googlebot_requests"] == 2
    assert result["bot_percentage"] == 75.0

def test_analyze_errors():
    entries = [
        LogEntry(ip="1.1.1.1", timestamp="t1", method="GET", path="/missing", status=404, user_agent="Googlebot"),
        LogEntry(ip="2.2.2.2", timestamp="t2", method="GET", path="/error", status=500, user_agent="Mozilla/5.0"),
        LogEntry(ip="3.3.3.3", timestamp="t3", method="GET", path="/ok", status=200, user_agent="Mozilla/5.0"),
    ]
    result = LogAnalyzer.analyze_errors(entries)
    assert result["404_count"] == 1
    assert result["5xx_count"] == 1
    assert len(result["top_404_paths"]) > 0

def test_analyze_redirects():
    entries = [
        LogEntry(ip="1.1.1.1", timestamp="t1", method="GET", path="/old", status=301, user_agent="Googlebot"),
        LogEntry(ip="2.2.2.2", timestamp="t2", method="GET", path="/old2", status=302, user_agent="Mozilla/5.0"),
    ]
    result = LogAnalyzer.analyze_redirects(entries)
    assert result["total_redirects"] == 2
    assert result["status_codes"][301] == 1
    assert result["status_codes"][302] == 1

def test_analyze_response_times():
    entries = [
        LogEntry(ip="1.1.1.1", timestamp="t1", method="GET", path="/a", status=200, response_time=0.5),
        LogEntry(ip="2.2.2.2", timestamp="t2", method="GET", path="/b", status=200, response_time=1.0),
        LogEntry(ip="3.3.3.3", timestamp="t3", method="GET", path="/c", status=200, response_time=2.0),
    ]
    result = LogAnalyzer.analyze_response_times(entries)
    assert result["count"] == 3
    assert result["avg"] == 1.167
    assert result["max"] == 2.0

def test_identify_crawl_issues():
    entries = [
        LogEntry(ip="1.1.1.1", timestamp="t1", method="GET", path="/missing", status=404, user_agent="Googlebot", response_time=3.0),
        LogEntry(ip="2.2.2.2", timestamp="t2", method="GET", path="/redirect", status=301, user_agent="Googlebot"),
    ]
    issues = LogAnalyzer.identify_crawl_issues(entries)
    assert len(issues) > 0
    types = [i["type"] for i in issues]
    assert "bot_404s" in types
    assert "slow_bot_responses" in types

def test_generate_seo_report():
    entries = [
        LogEntry(ip="1.1.1.1", timestamp="2024-01-01 10:00", method="GET", path="/page", status=200, user_agent="Googlebot", referer="https://google.com"),
        LogEntry(ip="2.2.2.2", timestamp="2024-01-01 11:00", method="GET", path="/missing", status=404, user_agent="Mozilla/5.0"),
    ]
    report = LogAnalyzer.generate_seo_report(entries)
    assert "summary" in report
    assert "crawl_analysis" in report
    assert "error_analysis" in report
    assert report["summary"]["total_requests"] == 2
