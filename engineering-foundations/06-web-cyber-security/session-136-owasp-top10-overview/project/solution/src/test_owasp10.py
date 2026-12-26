import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from owasp10 import *

def test_scan_sql_injection():
    code = 'cursor.execute("SELECT * FROM users WHERE id=" + user_id)'
    findings = scan_code(code)
    assert any(f["owasp"].startswith("A03") for f in findings)
    assert any(f["name"] == "SQL Injection" for f in findings)

def test_scan_command_injection():
    code = 'os.system("ping " + hostname)'
    findings = scan_code(code)
    assert any(f["owasp"].startswith("A03") for f in findings)
    assert any(f["name"] == "Command Injection" for f in findings)

def test_scan_weak_crypto():
    code = 'hashlib.md5(password.encode()).hexdigest()'
    findings = scan_code(code)
    assert any(f["owasp"].startswith("A02") for f in findings)

def test_scan_ssrf():
    code = 'requests.get(user_provided_url)'
    findings = scan_code(code)
    assert any(f["owasp"].startswith("A10") for f in findings)

def test_scan_debug_mode():
    code = 'DEBUG = True'
    findings = scan_code(code)
    assert any(f["owasp"].startswith("A05") for f in findings)

def test_scan_clean_code():
    code = 'def hello(): return "world"'
    findings = scan_code(code)
    assert len(findings) == 0

def test_owasp_summary():
    code = '''
    cursor.execute("SELECT * FROM t WHERE id=" + uid)
    os.system("ls " + path)
    hashlib.md5(pwd)
    '''
    findings = scan_code(code)
    summary = owasp_summary(findings)
    assert "A03" in summary  # injection
    assert "A02" in summary  # crypto

def test_severity_ordering():
    code = '''
    os.system("cmd " + x)
    print("hello")
    '''
    findings = scan_code(code)
    # Command injection (critical) should come before any medium/low
    assert findings[0]["severity"] in ("critical", "high")
