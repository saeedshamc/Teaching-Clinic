import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from canonical import *

SAMPLE_HTML = """
<html><head>
<title>Test Page</title>
<link rel="canonical" href="https://example.com/page">
<link rel="alternate" hreflang="en" href="https://example.com/en/page">
<link rel="alternate" hreflang="fa" href="https://example.com/fa/page">
</head><body>Content</body></html>
"""

def test_extract_canonical():
    canonical = CanonicalExtractor.extract(SAMPLE_HTML)
    assert canonical == "https://example.com/page"

def test_extract_all_canonicals():
    html = '<link rel="canonical" href="/a"><link rel="canonical" href="/b">'
    canonicals = CanonicalExtractor.extract_all(html)
    assert len(canonicals) == 2

def test_extract_hreflang():
    alternates = CanonicalExtractor.extract_hreflang(SAMPLE_HTML)
    assert len(alternates) == 2
    assert any(a["hreflang"] == "en" for a in alternates)
    assert any(a["hreflang"] == "fa" for a in alternates)

def test_validate_good_canonical():
    issues = CanonicalValidator.check(SAMPLE_HTML, "https://example.com/page")
    critical = [i for i in issues if i.severity == "critical"]
    assert len(critical) == 0

def test_validate_missing_canonical():
    html = "<html><head><title>Test</title></head><body></body></html>"
    issues = CanonicalValidator.check(html, "https://example.com/page")
    assert any(i.type == "missing" for i in issues)

def test_validate_conflicting_canonicals():
    html = '<link rel="canonical" href="/a"><link rel="canonical" href="/b">'
    issues = CanonicalValidator.check(html, "https://example.com/page")
    assert any(i.type == "conflicting" for i in issues)

def test_validate_cross_domain():
    html = '<link rel="canonical" href="https://other.com/page">'
    issues = CanonicalValidator.check(html, "https://example.com/page")
    assert any(i.type == "cross_domain" for i in issues)

def test_normalize_url():
    url3 = "http://www.example.com/page"
    url4 = "https://example.com/page"
    assert CanonicalValidator.normalize_url(url3) != CanonicalValidator.normalize_url(url4)

def test_detect_parameter_duplicates():
    urls = [
        "https://example.com/product?id=1",
        "https://example.com/product?id=2",
        "https://example.com/product?id=1&color=red",
    ]
    dups = DuplicateContentDetector.detect_parameter_duplicates(urls)
    assert len(dups) > 0
    assert dups[0]["type"] == "parameter_variation"

def test_detect_trailing_slash():
    urls = [
        "https://example.com/page",
        "https://example.com/page/",
    ]
    dups = DuplicateContentDetector.detect_trailing_slash_duplicates(urls)
    assert len(dups) > 0

def test_detect_protocol_duplicates():
    urls = [
        "http://example.com/page",
        "https://example.com/page",
    ]
    dups = DuplicateContentDetector.detect_protocol_duplicates(urls)
    assert len(dups) > 0

def test_detect_www_duplicates():
    urls = [
        "https://www.example.com/page",
        "https://example.com/page",
    ]
    dups = DuplicateContentDetector.detect_www_duplicates(urls)
    assert len(dups) > 0

def test_canonical_strategy():
    result = CanonicalStrategy.recommend(
        "http://www.example.com/page?utm_source=x",
        duplicate_urls=["https://example.com/page?utm_source=x", "https://example.com/page?utm_source=y"]
    )
    assert len(result["recommendations"]) > 0
    assert result["primary_action"]
