import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from cors_tls import *

def test_cors_config_basic():
    cors = CORSConfig(allowed_origins=["https://app.example.com"])
    assert cors.validate_origin("https://app.example.com")
    assert not cors.validate_origin("https://evil.com")
    assert not cors.validate_origin("null")

def test_cors_headers():
    cors = CORSConfig(allowed_origins=["https://app.example.com"], allow_credentials=True)
    headers = cors.build_headers("https://app.example.com")
    assert headers["Access-Control-Allow-Origin"] == "https://app.example.com"
    assert headers["Access-Control-Allow-Credentials"] == "true"

def test_cors_preflight():
    cors = CORSConfig(allowed_origins=["https://app.example.com"])
    result = cors.handle_preflight("https://app.example.com", "GET", "")
    assert result["status"] == 200
    assert "Access-Control-Allow-Origin" in result["headers"]
    result2 = cors.handle_preflight("https://evil.com", "GET", "")
    assert result2["status"] == 403

def test_cors_wildcard_with_credentials():
    cors = CORSConfig(allowed_origins=["*"], allow_credentials=True)
    with pytest.raises(ValueError):
        cors.validate_origin("https://app.example.com")

def test_cors_misconfig_detection():
    bad = CORSConfig(allowed_origins=["*"], allow_credentials=True)
    issues = CORSAttackSimulator.detect_misconfig(bad)
    assert any("Wildcard" in i for i in issues)
    bad2 = CORSConfig(allowed_origins=["null"])
    issues2 = CORSAttackSimulator.detect_misconfig(bad2)
    assert any("null" in i for i in issues2)

def test_tls_config_validate():
    good = TLSConfig()
    assert len(good.validate()) == 0
    bad = TLSConfig(min_version="TLSv1.0", cipher_suites=["TLS_RSA_WITH_AES_128_CBC_SHA"])
    issues = bad.validate()
    assert len(issues) > 0

def test_hsts_preload_check():
    hsts = "max-age=63072000; includeSubDomains; preload"
    result = HSTSPreloadChecker.check_preload_eligibility("example.com", hsts)
    assert result["eligible"] is True
    hsts2 = "max-age=31536000; includeSubDomains"
    result2 = HSTSPreloadChecker.check_preload_eligibility("example.com", hsts2)
    assert result2["eligible"] is False
    assert not result2["requirements"]["preload"]

def test_https_checker_http():
    result = HTTPSChecker.check_url("http://example.com")
    assert result["is_https"] is False
    assert "Not using HTTPS" in result["issues"]
