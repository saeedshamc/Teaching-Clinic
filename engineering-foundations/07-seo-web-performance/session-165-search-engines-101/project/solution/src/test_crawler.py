import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from crawler import *

SAMPLE_HTML = """
<html>
<head>
<title>Test Page Title</title>
<meta name="description" content="A test page for SEO analysis">
<link rel="canonical" href="https://example.com/page">
</head>
<body>
<h1>Main Heading</h1>
<p>This is a test page with some content for SEO analysis.</p>
<a href="/page2">Internal Link</a>
<a href="https://external.com">External Link</a>
<img src="/img1.jpg" alt="Image 1">
<img src="/img2.jpg">
</body>
</html>
"""

def test_extract_title():
    title = HTMLParser.extract_title(SAMPLE_HTML)
    assert title == "Test Page Title"

def test_extract_meta_description():
    desc = HTMLParser.extract_meta_description(SAMPLE_HTML)
    assert "test page" in desc

def test_extract_h1():
    h1s = HTMLParser.extract_h1_tags(SAMPLE_HTML)
    assert len(h1s) == 1
    assert "Main Heading" in h1s[0]

def test_extract_canonical():
    canonical = HTMLParser.extract_canonical(SAMPLE_HTML)
    assert canonical == "https://example.com/page"

def test_extract_links():
    internal, external = HTMLParser.extract_links(SAMPLE_HTML, "https://example.com/page")
    assert len(internal) >= 1
    assert len(external) >= 1

def test_count_words():
    words = HTMLParser.count_words(SAMPLE_HTML)
    assert words > 5

def test_count_images():
    total, with_alt = HTMLParser.count_images(SAMPLE_HTML)
    assert total == 2
    assert with_alt == 1

def test_analyze_page():
    analysis = HTMLParser.analyze(SAMPLE_HTML, "https://example.com/page")
    assert analysis.title == "Test Page Title"
    assert analysis.h1_tags
    assert analysis.word_count > 0
    assert len(analysis.internal_links) > 0

def test_seo_audit_good_page():
    analysis = HTMLParser.analyze(SAMPLE_HTML, "https://example.com/page")
    issues = SEOAuditor.audit_page(analysis)
    critical = [i for i in issues if i["severity"] == "critical"]
    assert len(critical) == 0

def test_seo_audit_bad_page():
    bad_html = "<html><body><p>Short content</p></body></html>"
    analysis = HTMLParser.analyze(bad_html, "https://example.com/bad")
    issues = SEOAuditor.audit_page(analysis)
    assert len(issues) > 0
    assert any("title" in i["issue"].lower() for i in issues)

def test_robots_checker():
    robots = """
    User-agent: *
    Disallow: /admin/
    Disallow: /private/
    Allow: /private/public/
    """
    checker = RobotsChecker(robots)
    assert not checker.is_allowed("https://example.com/admin/panel", "googlebot")
    assert not checker.is_allowed("https://example.com/private/secret", "googlebot")
    assert checker.is_allowed("https://example.com/private/public/page", "googlebot")
    assert checker.is_allowed("https://example.com/public/page", "googlebot")

def test_indexability():
    result = IndexabilityChecker.check(SAMPLE_HTML, status=200)
    assert result["indexable"] is True
    noindex_html = '<html><head><meta name="robots" content="noindex"></head><body></body></html>'
    result2 = IndexabilityChecker.check(noindex_html, status=200)
    assert result2["indexable"] is False
    result3 = IndexabilityChecker.check(SAMPLE_HTML, status=404)
    assert result3["indexable"] is False
