import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from misconfig_lab import *

def test_detect_debug_mode():
    code = "DEBUG = True\nSECRET_KEY = 'dev'"
    issues = scan_config_file(code)
    assert any(i.category == "A05" and "Debug" in i.description for i in issues)

def test_detect_default_creds():
    code = "admin_password = 'admin123'"
    issues = scan_config_file(code)
    assert any(i.severity == "CRITICAL" for i in issues)

def test_detect_permissive_cors():
    code = "Access-Control-Allow-Origin: *"
    issues = scan_config_file(code)
    assert any("CORS" in i.description for i in issues)

def test_detect_weak_tls():
    config = "ssl_protocols TLSv1.0 TLSv1.1; cipher RC4;"
    issues = scan_config_file(config)
    assert any("TLS" in i.description or "cipher" in i.description.lower() for i in issues)

def test_clean_config():
    code = """
    DEBUG = False
    SECRET_KEY = os.environ.get('SECRET_KEY')
    ALLOWED_HOSTS = ['example.com']
    SECURE_SSL_REDIRECT = True
    SESSION_COOKIE_SECURE = True
    """
    issues = scan_config_file(code)
    critical = [i for i in issues if i.severity == "CRITICAL"]
    assert len(critical) == 0

def test_scan_dependencies():
    reqs = """
    Django==4.2.0
    requests==2.31.0
    flask==2.3.0
    """
    deps = scan_dependency_file(reqs)
    assert len(deps) == 3
    assert deps[0].name == "Django"
    assert deps[0].version == "4.2.0"

def test_eol_detection():
    deps = [
        DependencyInfo("django", "1.11.0"),
        DependencyInfo("requests", "2.31.0"),
        DependencyInfo("flask", "2.3.0"),
    ]
    findings = check_eol_dependencies(deps)
    assert len(findings) >= 1
    assert findings[0]["package"] == "django"

def test_hardening_checklist():
    checklist = generate_hardening_checklist()
    assert len(checklist) >= 10
    assert any("debug" in item.lower() for item in checklist)
    assert any("TLS" in item or "HTTPS" in item for item in checklist)
