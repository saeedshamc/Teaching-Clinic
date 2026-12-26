import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from validation_lab import *

def test_email_validation():
    assert Validator.is_email("user@example.com")
    assert Validator.is_email("test.user+tag@sub.domain.co.uk")
    assert not Validator.is_email("not-an-email")
    assert not Validator.is_email("@example.com")
    assert not Validator.is_email("user@")

def test_phone_validation():
    assert Validator.is_phone("+1-555-123-4567")
    assert Validator.is_phone("5551234567")
    assert Validator.is_phone("(555) 123-4567")
    assert not Validator.is_phone("123")
    assert not Validator.is_phone("abc-def-ghij")

def test_uuid_validation():
    assert Validator.is_uuid("550e8400-e29b-41d4-a716-446655440000")
    assert Validator.is_uuid("6ba7b810-9dad-11d1-80b4-00c04fd430c8")
    assert not Validator.is_uuid("not-a-uuid")
    assert not Validator.is_uuid("550e8400e29b41d4a716446655440000")

def test_safe_string():
    assert Validator.is_safe_string("Hello World")
    assert not Validator.is_safe_string("<script>alert('xss')</script>")
    assert not Validator.is_safe_string("javascript:alert(1)")
    assert not Validator.is_safe_string("onerror=alert(1)")
    assert Validator.is_safe_string("<b>bold</b>", allow_html=True)

def test_sanitize_string():
    assert Validator.sanitize_string("  hello  ") == "hello"
    assert Validator.sanitize_string("a" * 2000, max_length=100) == "a" * 100
    assert Validator.sanitize_string("hello\x00world") == "helloworld"

def test_validate_int():
    assert Validator.validate_int("42") == 42
    assert Validator.validate_int("-5", min_val=-10) == -5
    assert Validator.validate_int("100", max_val=50) is None
    assert Validator.validate_int("abc") is None
    assert Validator.validate_int("10.5") is None

def test_validate_date():
    assert Validator.validate_date("2024-01-15")
    assert not Validator.validate_date("2024-13-45")
    assert not Validator.validate_date("01/15/2024")
    assert not Validator.validate_date("not-a-date")

def test_html_encoding():
    encoded = Encoder.html_encode('<script>alert("xss")</script>')
    assert "<script>" not in encoded
    assert "&lt;script&gt;" in encoded
    assert Encoder.html_decode(encoded) == '<script>alert("xss")</script>'

def test_js_encoding():
    encoded = Encoder.js_encode("'; alert('xss'); //")
    assert encoded.startswith("\\'")
    assert "alert" in encoded

def test_url_encoding():
    encoded = Encoder.url_encode("hello world?&=")
    assert " " not in encoded
    assert Encoder.url_decode(encoded) == "hello world?&="

def test_context_validation():
    safe, _ = ContextValidator.validate_for_context("<script>alert(1)</script>", "html")
    assert not safe
    safe, _ = ContextValidator.validate_for_context("Hello World", "html")
    assert safe
    safe, _ = ContextValidator.validate_for_context("admin' OR '1'='1", "sql")
    assert not safe
    safe, _ = ContextValidator.validate_for_context("John Doe", "sql")
    assert safe

def test_detect_encoding_issues():
    code = '''
    element.innerHTML = userInput;
    return f"<div>{name}</div>";
    '''
    issues = detect_encoding_issues(code)
    assert len(issues) >= 1
    assert any(i["type"] == "XSS" for i in issues)
