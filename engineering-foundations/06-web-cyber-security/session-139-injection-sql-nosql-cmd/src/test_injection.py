import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from injection_lab import *

VULN_CODE = '''
@app.route('/search')
def search():
    name = request.args.get('name')
    query = f"SELECT * FROM patients WHERE name LIKE '%{name}%'"
    conn.execute(query)

@app.route('/ping')
def ping():
    host = request.args.get('host')
    subprocess.run(f"ping {host}", shell=True)
'''

SAFE_CODE = '''
@app.route('/search')
def search():
    name = request.args.get('name')
    conn.execute("SELECT * FROM patients WHERE name LIKE ?", (name,))
'''

def test_detect_sql_injection():
    findings = detect_sql_injection_patterns(VULN_CODE)
    assert len(findings) >= 1
    assert findings[0]["type"] == "SQLi"

def test_detect_command_injection():
    findings = detect_command_injection_patterns(VULN_CODE)
    assert len(findings) >= 1
    assert any(f["type"] == "CmdInjection" for f in findings)

def test_clean_code_no_findings():
    sqli = detect_sql_injection_patterns(SAFE_CODE)
    assert len(sqli) == 0

def test_sanitize_input():
    assert sanitize_input("hello") == "hello"
    assert sanitize_input("hello\x00world") == "helloworld"
    assert sanitize_input("a" * 2000, max_length=100) == "a" * 100
    assert sanitize_input(None) == ""
    assert sanitize_input(123) == ""

def test_validate_identifier():
    assert validate_identifier("users")
    assert validate_identifier("_private")
    assert validate_identifier("table1")
    assert not validate_identifier("users; DROP TABLE")
    assert not validate_identifier("1starts_with_number")
    assert not validate_identifier("has-dash")

def test_safe_like_pattern():
    assert safe_like_pattern("100%") == "100\%"
    assert safe_like_pattern("test_name") == "test\_name"
    assert safe_like_pattern("normal") == "normal"

def test_nosql_patterns():
    code = '''
    db.patients.find({"$where": "this.age > 18"})
    db.users.find({"name": {"$regex": request.args.get('q')}})
    '''
    findings = detect_nosql_injection_patterns(code)
    assert len(findings) >= 1
