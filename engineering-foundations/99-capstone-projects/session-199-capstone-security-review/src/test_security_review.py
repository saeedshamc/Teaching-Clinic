import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from security_review import *

def test_security_check_creation():
    check = SecurityCheck("AUTH-001", "Password hashing", Category.AUTHENTICATION, "manual")
    data = check.to_dict()
    assert data["id"] == "AUTH-001"
    assert data["category"] == "authentication"

def test_all_checks_count():
    checks = SecurityChecklist.get_all_checks()
    assert len(checks) >= 30
    categories = {c.category for c in checks}
    assert Category.AUTHENTICATION in categories
    assert Category.AUTHORIZATION in categories
    assert Category.INFRASTRUCTURE in categories

def test_auth_checks():
    checks = SecurityChecklist.get_authentication_checks()
    assert len(checks) == 6
    assert all(c.category == Category.AUTHENTICATION for c in checks)

def test_authorization_checks():
    checks = SecurityChecklist.get_authorization_checks()
    assert len(checks) == 4
    # IDOR check should be critical
    idor = next(c for c in checks if "IDOR" in c.name)
    assert idor.severity_if_fail == Severity.CRITICAL

def test_security_finding():
    finding = SecurityFinding(
        id="TEST-001", title="Test finding",
        category=Category.INPUT_VALIDATION,
        severity=Severity.HIGH,
        description="Test description",
        recommendation="Fix it",
        cwe="CWE-79"
    )
    data = finding.to_dict()
    assert data["severity"] == "high"
    assert data["status"] == "open"

def test_header_scan():
    findings = SecurityScanner.scan_headers()
    assert len(findings) >= 1
    assert all(f.category == Category.INFRASTRUCTURE for f in findings)
    # Should include CSP and Referrer-Policy
    titles = [f.title for f in findings]
    assert any("Content-Security-Policy" in t for t in titles)

def test_dependency_scan():
    reqs = "django==2.2\nrequests==2.25.0\nflask==2.0"
    findings = SecurityScanner.scan_dependencies(reqs)
    assert len(findings) >= 2
    assert any("django" in f.title.lower() for f in findings)
    assert any(f.severity == Severity.HIGH for f in findings)

def test_code_pattern_scan():
    code = """
import os
eval(user_input)
password = "hardcoded123"
os.system("ls " + filename)
"""
    findings = SecurityScanner.scan_code_patterns(code)
    assert len(findings) >= 3
    titles = [f.title for f in findings]
    assert any("eval" in t for t in titles)
    assert any("password" in t.lower() for t in titles)
    assert any("os.system" in t for t in titles)

def test_security_report_score():
    report = SecurityReport()
    
    # Add some findings
    report.add_finding(SecurityFinding(
        id="F1", title="Critical issue", category=Category.AUTHENTICATION,
        severity=Severity.CRITICAL, description="", recommendation=""
    ))
    report.add_finding(SecurityFinding(
        id="F2", title="High issue", category=Category.API_SECURITY,
        severity=Severity.HIGH, description="", recommendation=""
    ))
    
    # Mark some checks
    for i in range(80):
        report.mark_check(f"CHK-{i}", True)
    for i in range(20):
        report.mark_check(f"CHK-{i+80}", False)
    
    score = report.get_score()
    assert score["score"] < 100  # Penalty for findings
    assert score["total_checks"] == 100
    assert score["open_findings"]["critical"] == 1
    assert score["open_findings"]["high"] == 1

def test_security_report_grades():
    report = SecurityReport()
    # Perfect score
    for i in range(100):
        report.mark_check(f"CHK-{i}", True)
    assert report.get_score()["grade"] == "A"
    
    # Poor score
    report2 = SecurityReport()
    for i in range(100):
        report2.mark_check(f"CHK-{i}", False)
    assert report2.get_score()["grade"] == "F"

def test_summary_generation():
    report = SecurityReport()
    report.add_finding(SecurityFinding(
        id="F1", title="Test", category=Category.LOGGING,
        severity=Severity.MEDIUM, description="", recommendation=""
    ))
    report.mark_check("CHK-1", True)
    report.mark_check("CHK-2", False)
    
    summary = report.generate_summary()
    assert summary["total_findings"] == 1
    assert summary["open_findings"] == 1
    assert summary["checks_passed"] == 1
    assert summary["checks_failed"] == 1
    assert "recommendation" in summary

def test_fixed_findings_not_counted():
    report = SecurityReport()
    report.add_finding(SecurityFinding(
        id="F1", title="Fixed", category=Category.AUTHENTICATION,
        severity=Severity.CRITICAL, description="", recommendation="",
        status="fixed"
    ))
    report.mark_check("CHK-1", True)
    
    score = report.get_score()
    # Fixed findings shouldn't penalize score
    assert score["open_findings"]["critical"] == 0
