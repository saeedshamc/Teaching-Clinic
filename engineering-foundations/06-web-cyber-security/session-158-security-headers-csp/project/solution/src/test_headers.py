import sys, os, re; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from headers import *

def test_csp_build_basic():
    csp = CSPConfig()
    header = csp.build()
    assert "default-src 'self'" in header
    assert "script-src 'self'" in header
    assert "object-src 'none'" in header
    assert "frame-ancestors 'none'" in header
    assert "upgrade-insecure-requests" in header

def test_csp_report_only():
    csp = CSPConfig(enforce=False)
    assert csp.header_name() == "Content-Security-Policy-Report-Only"
    csp2 = CSPConfig(enforce=True)
    assert csp2.header_name() == "Content-Security-Policy"

def test_middleware_adds_headers():
    mw = SecurityHeadersMiddleware()
    result = mw.process_response({"Content-Type": "text/html"})
    assert "Strict-Transport-Security" in result
    assert "X-Content-Type-Options" in result
    assert "Content-Security-Policy" in result
    assert "X-XSS-Protection" not in result

def test_nonce_generation():
    nonce1 = NonceProvider.generate()
    nonce2 = NonceProvider.generate()
    assert nonce1 != nonce2
    assert len(nonce1) > 10

def test_script_hash():
    script = "alert('hello')"
    h = NonceProvider.hash_script(script)
    assert h.startswith("'sha256-")
    assert len(h) > 20

def test_csp_analysis_weak():
    weak_csp = "default-src *; script-src 'unsafe-inline' 'unsafe-eval'"
    issues = CSPAnalyzer.analyze(weak_csp)
    assert len(issues) > 0
    assert any("unsafe-inline" in i for i in issues)
    assert any("unsafe-eval" in i for i in issues)
    assert any("wildcard" in i for i in issues)

def test_csp_analysis_strong():
    strong_csp = "default-src 'self'; script-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'"
    issues = CSPAnalyzer.analyze(strong_csp)
    assert len(issues) < 3

def test_hsts_build():
    hsts = HSTSConfig.build(max_age=63072000, include_subdomains=True, preload=True)
    assert "max-age=63072000" in hsts
    assert "includeSubDomains" in hsts
    assert "preload" in hsts

def test_permissions_policy():
    pp = PermissionsPolicy.build(disabled=["camera", "microphone", "geolocation"])
    assert "camera=()" in pp
    assert "microphone=()" in pp
    assert "geolocation=()" in pp
