import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from onpage import *

GOOD_HTML = """
<html>
<head>
<title>Complete Guide to Python Programming for Beginners</title>
<meta name="description" content="Learn Python programming from scratch with this comprehensive guide. Perfect for beginners who want to start coding.">
<link rel="canonical" href="https://example.com/python-guide">
<meta property="og:title" content="Python Guide">
<meta property="og:description" content="Learn Python">
<meta property="og:image" content="https://example.com/img.jpg">
<meta name="viewport" content="width=device-width">
</head>
<body>
<h1>Python Programming Guide</h1>
<h2>Getting Started</h2>
<p>Python is a versatile programming language...</p>
<h2>Advanced Topics</h2>
<p>Once you master the basics...</p>
<img src="/diagram.png" alt="Python flowchart" loading="lazy">
<a href="/learn">Learn more</a>
<a href="/tutorials">Tutorials</a>
<a href="/examples">Examples</a>
</body>
</html>
"""

BAD_HTML = """
<html>
<head><title>Bad</title></head>
<body>
<h2>No H1 here</h2>
<p>Short content.</p>
<img src="/img.png">
</body>
</html>
"""

def test_analyze_good_page():
    score = OnPageAnalyzer.analyze(GOOD_HTML, "https://example.com/python-guide")
    assert score.total_score > 60
    assert score.grade in ["A", "B", "C"]

def test_analyze_bad_page():
    score = OnPageAnalyzer.analyze(BAD_HTML, "https://example.com/bad")
    assert score.total_score < 50
    assert score.grade in ["D", "F"]

def test_title_check():
    score, issues = OnPageAnalyzer._check_title(GOOD_HTML)
    assert score > 10
    assert len(issues) == 0

def test_missing_title():
    html = "<html><body>No title</body></html>"
    score, issues = OnPageAnalyzer._check_title(html)
    assert score == 0
    assert any("Missing" in i["issue"] for i in issues)

def test_heading_structure():
    score, issues = OnPageAnalyzer._check_headings(GOOD_HTML)
    assert score > 10

def test_multiple_h1():
    html = "<h1>First</h1><h1>Second</h1>"
    score, issues = OnPageAnalyzer._check_headings(html)
    assert any("Multiple H1" in i["issue"] for i in issues)

def test_content_check():
    score, issues = OnPageAnalyzer._check_content(GOOD_HTML)
    assert score >= 10

def test_image_check():
    score, issues = OnPageAnalyzer._check_images(GOOD_HTML)
    assert score >= 8

def test_missing_alt():
    html = '<img src="/img.png">'
    score, issues = OnPageAnalyzer._check_images(html)
    assert any("alt" in i["issue"].lower() for i in issues)

def test_link_check():
    score, issues = OnPageAnalyzer._check_links(GOOD_HTML, "https://example.com/python-guide")
    assert score > 5

def test_technical_check():
    score, issues = OnPageAnalyzer._check_technical(GOOD_HTML)
    assert score > 5

def test_noindex_detection():
    html = '<meta name="robots" content="noindex">'
    score, issues = OnPageAnalyzer._check_technical(html)
    assert any("noindex" in i["issue"].lower() for i in issues)

def test_content_optimizer():
    result = ContentOptimizer.analyze_content(GOOD_HTML, "python")
    assert result["word_count"] > 0
    assert "readability_score" in result
