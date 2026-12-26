import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from api_security import *

def test_analyze_idor():
    issues = analyze_api_endpoint("GET", "/api/users/123", ownership_check=False)
    assert any(i["api"] == "API1" for i in issues)

def test_analyze_auth_no_rate_limit():
    issues = analyze_api_endpoint("POST", "/api/login", rate_limited=False)
    assert any(i["api"] == "API2" for i in issues)

def test_analyze_admin_no_auth():
    issues = analyze_api_endpoint("DELETE", "/api/admin/users", auth_required=False)
    assert any(i["api"] == "API5" for i in issues)

def test_analyze_report_no_limit():
    issues = analyze_api_endpoint("GET", "/api/reports/generate", rate_limited=False)
    assert any(i["api"] == "API4" for i in issues)

def test_analyze_ssrf():
    issues = analyze_api_endpoint("POST", "/api/fetch-url", rate_limited=False)
    assert any(i["api"] == "API7" for i in issues)

def test_analyze_clean_endpoint():
    issues = analyze_api_endpoint("GET", "/api/patients", auth_required=True, rate_limited=True, ownership_check=True)
    assert len(issues) == 0

def test_api_report():
    endpoints = [
        {"method": "GET", "path": "/api/users/{id}", "ownership_check": False},
        {"method": "POST", "path": "/api/login", "rate_limited": False},
        {"method": "GET", "path": "/api/patients", "auth_required": True},
    ]
    report = api_security_report(endpoints)
    assert report["total_issues"] >= 2
    assert "CRITICAL" in report["severity_breakdown"]
    assert "HIGH" in report["severity_breakdown"]

def test_owasp_api_coverage():
    assert len(OWASP_API) == 10
    cats = [a.value.split("–")[0].strip() for a in OWASP_API]
    assert len(set(cats)) == 10
