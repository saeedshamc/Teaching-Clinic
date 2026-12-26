import sys, os, tempfile; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from sec_testing import *

def test_sast_sql_injection():
    code = 'cursor.execute(f"SELECT * FROM users WHERE id = {user_id}")'
    findings = SASTScanner.scan_file("test.py", code)
    assert len(findings) > 0
    assert any("sql" in f.title.lower() for f in findings)

def test_sast_command_injection():
    code = 'os.system(f"ping {host}")'
    findings = SASTScanner.scan_file("test.py", code)
    assert len(findings) > 0
    assert any("command" in f.title.lower() or "injection" in f.title.lower() for f in findings)

def test_sast_hardcoded_secret():
    code = 'API_KEY = "sk-123456789012345678901234567890123456789012345678"'
    findings = SASTScanner.scan_file("test.py", code)
    assert len(findings) > 0
    assert any("secret" in f.title.lower() or "credential" in f.description.lower() for f in findings)

def test_sast_weak_crypto():
    code = 'hashlib.md5(password.encode()).hexdigest()'
    findings = SASTScanner.scan_file("test.py", code)
    assert len(findings) > 0
    assert any("crypto" in f.title.lower() or "hash" in f.description.lower() for f in findings)

def test_dast_security_headers():
    headers = {"Content-Type": "text/html"}
    findings = DASTScanner.check_security_headers(headers)
    assert len(findings) > 0
    assert any("HSTS" in f.title or "Strict-Transport" in f.title for f in findings)
    assert any("CSP" in f.title or "Content-Security" in f.title for f in findings)

def test_dast_cors_wildcard():
    headers = {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Credentials": "true",
    }
    findings = DASTScanner.check_cors(headers)
    assert len(findings) > 0
    assert any(f.severity == FindingSeverity.CRITICAL for f in findings)

def test_dast_cookie_security():
    cookies = [{"name": "session", "secure": False, "httponly": False}]
    findings = DASTScanner.check_cookie_security(cookies)
    assert len(findings) >= 2
    assert any("Secure" in f.title for f in findings)
    assert any("HttpOnly" in f.title for f in findings)

def test_dependency_scan():
    reqs = "requests>=2.0.0\ndjango==4.2.0\neval"
    findings = DependencyScanner.scan_requirements(reqs)
    assert len(findings) > 0
    assert any("Unpinned" in f.title for f in findings)
    assert any("Dangerous" in f.title for f in findings)

def test_disclosure_report():
    report = DisclosureTemplate.create_report(
        "SQL Injection in login", "high",
        "User input not sanitized in login query",
        ["Go to /login", "Enter ' OR 1=1--", "Observe bypass"],
        "Full database access",
        "Use parameterized queries"
    )
    assert report["status"] == "reported"
    assert len(report["reproduction_steps"]) == 3
    email = DisclosureTemplate.generate_email(report)
    assert "SQL Injection" in email
    assert "Reproduction Steps" in email

def test_security_test_runner():
    runner = SecurityTestRunner()
    headers = {"Content-Type": "text/html"}
    dast_findings = runner.run_dast(headers)
    dep_findings = runner.run_dependency_scan("requests>=2.0\neval")
    runner.findings = dast_findings + dep_findings
    report = runner.generate_report()
    assert report["total_findings"] > 0
    assert report["risk_level"] in ["CRITICAL", "HIGH", "MEDIUM", "LOW"]
