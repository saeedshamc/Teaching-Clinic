import sys, os, time; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from sec_lab import *

def test_security_logger():
    logger = SecurityLogger()
    logger.log(LogEvent.AUTH_SUCCESS, user_id="u1", ip="1.2.3.4")
    logger.log(LogEvent.AUTH_FAILURE, user_id="u1", ip="1.2.3.4", severity="WARN")
    logger.log(LogEvent.DATA_ACCESS, user_id="u2", resource="patient/123")
    assert len(logger.entries) == 3
    assert len(logger.alerts) == 1
    auth_events = logger.get_events(event_type="auth_failure")
    assert len(auth_events) == 1

def test_auth_summary():
    logger = SecurityLogger()
    for _ in range(3):
        logger.log(LogEvent.AUTH_FAILURE, user_id="u1", severity="WARN")
    logger.log(LogEvent.AUTH_SUCCESS, user_id="u1")
    summary = logger.auth_summary(user_id="u1")
    assert summary["total"] == 4
    assert summary["failure"] == 3
    assert summary["success"] == 1
    assert summary["failure_rate"] == 75.0

def test_ssrf_blocks_internal():
    ssrf = SSRFProtector()
    assert not ssrf.validate_url("http://localhost/admin")[0]
    assert not ssrf.validate_url("http://127.0.0.1:8080")[0]
    assert not ssrf.validate_url("http://192.168.1.1")[0]
    assert not ssrf.validate_url("http://169.254.169.254/latest/meta-data")[0]
    assert not ssrf.validate_url("file:///etc/passwd")[0]
    assert ssrf.validate_url("https://api.example.com/data")[0]
    assert ssrf.validate_url("http://public-api.com")[0]

def test_ssrf_whitelist():
    ssrf = SSRFProtector(allowed_domains=["api.example.com", "cdn.example.com"])
    assert ssrf.validate_url("https://api.example.com/data")[0]
    assert not ssrf.validate_url("https://evil.com/data")[0]
    assert not ssrf.validate_url("https://api.example.com.evil.com/data")[0]

def test_ssrf_userinfo_trick():
    ssrf = SSRFProtector()
    assert not ssrf.validate_url("http://evil.com@localhost/admin")[0]

def test_detect_ssrf_patterns():
    code = '''
    url = request.args.get('callback')
    response = requests.get(url)
    data = urllib.request.urlopen(request.form['url'])
    '''
    findings = detect_ssrf_patterns(code)
    assert len(findings) >= 1

def test_logging_gaps():
    code_no_log = "def login(): check_password()"
    code_with_log = "def login(): logger.log('auth'); check_password()"
    assert len(detect_logging_gaps(code_no_log)) > 0
    assert len(detect_logging_gaps(code_with_log)) == 0
