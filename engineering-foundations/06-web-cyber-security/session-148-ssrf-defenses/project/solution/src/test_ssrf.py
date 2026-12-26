import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from ssrf_protector import *

def fake_resolver(hostname):
    if "evil.com" in hostname:
        return ["6.6.6.6"]
    if hostname.endswith("example.com"):
        return ["93.184.216.34"]
    return ["93.184.216.34"]

def test_block_localhost():
    p = AdvancedSSRFProtector()
    check = p.validate_url("http://localhost/admin")
    assert not check.safe

def test_block_private_ip():
    p = AdvancedSSRFProtector()
    for url in ["http://192.168.1.1", "http://10.0.0.1", "http://172.16.0.1"]:
        check = p.validate_url(url)
        assert not check.safe, f"Should block {url}"

def test_block_metadata():
    p = AdvancedSSRFProtector()
    check = p.validate_url("http://169.254.169.254/latest/meta-data")
    assert not check.safe

def test_allow_public():
    p = AdvancedSSRFProtector(resolver=fake_resolver)
    check = p.validate_url("https://api.example.com/data")
    assert check.safe

def test_block_bad_scheme():
    p = AdvancedSSRFProtector()
    assert not p.validate_url("file:///etc/passwd").safe
    assert not p.validate_url("gopher://internal:70/").safe

def test_whitelist_domains():
    p = AdvancedSSRFProtector(allowed_domains=["api.example.com"], resolver=fake_resolver)
    assert p.validate_url("https://api.example.com/data").safe
    assert not p.validate_url("https://evil.com/data").safe
    assert not p.validate_url("https://api.example.com.evil.com/data").safe

def test_redirect_chain():
    p = AdvancedSSRFProtector(resolver=fake_resolver)
    check = p.validate_redirect_chain(
        "https://example.com",
        ["https://cdn.example.com", "https://api.example.com"]
    )
    assert check.safe
    check = p.validate_redirect_chain(
        "https://example.com",
        ["http://192.168.1.1/admin"]
    )
    assert not check.safe
    assert "redirect" in check.reason.lower()

def test_ip_whitelist():
    p = AdvancedSSRFProtector(allowed_ips=["8.8.8.8"], block_private=False)
    assert p.validate_url("http://8.8.8.8/dns").safe
    assert not p.validate_url("http://1.1.1.1/dns").safe

def test_detect_ssrf_vectors():
    code = '''
    url = request.args.get('callback')
    response = requests.get(url)
    webhook_url = request.form.get('webhook')
    '''
    findings = detect_ssrf_vectors(code)
    assert len(findings) >= 1

def test_generate_rules():
    rules = generate_ssrf_rules()
    assert len(rules) >= 8
    assert any("private" in r.lower() for r in rules)
