import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from xss_lab import *

def test_detect_basic_xss():
    payload = '<script>alert("xss")</script>'
    findings = detect_xss_payload(payload)
    assert len(findings) >= 1

def test_detect_event_handler():
    payload = '<img src=x onerror=alert(1)>'
    findings = detect_xss_payload(payload)
    assert len(findings) >= 1

def test_detect_javascript_url():
    payload = '<a href="javascript:alert(1)">click</a>'
    findings = detect_xss_payload(payload)
    assert len(findings) >= 1

def test_detect_encoded_xss():
    payload = '%3Cscript%3Ealert(1)%3C/script%3E'
    findings = detect_xss_payload(payload)
    assert len(findings) >= 1

def test_clean_input():
    findings = detect_xss_payload("Hello World")
    assert len(findings) == 0

def test_sanitize_html():
    dirty = '<p>Hello</p><script>alert(1)</script><b>World</b>'
    clean = sanitize_html(dirty)
    assert "<script>" not in clean
    assert "<b>" in clean or "<p>" in clean
    assert "alert" not in clean

def test_sanitize_event_handlers():
    dirty = '<img src=x onerror=alert(1)>'
    clean = sanitize_html(dirty)
    assert "onerror" not in clean

def test_html_encoding():
    encoded = encode_for_html('<script>alert(1)</script>')
    assert "<script>" not in encoded
    assert "&lt;script&gt;" in encoded

def test_js_encoding():
    encoded = encode_for_js("'; alert('xss'); //")
    assert "\'" in encoded

def test_csp_header():
    csp = build_csp_header()
    assert "default-src 'self'" in csp
    assert "script-src" in csp
    assert "object-src 'none'" in csp

def test_csp_with_nonce():
    csp = build_csp_header(nonce="abc123")
    assert "nonce-abc123" in csp
