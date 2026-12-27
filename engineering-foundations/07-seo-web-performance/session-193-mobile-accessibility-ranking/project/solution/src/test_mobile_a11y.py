import sys, os, json; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from mobile_a11y import *

def test_mobile_check_viewport_good():
    html = '<html><head><meta name="viewport" content="width=device-width, initial-scale=1"></head><body></body></html>'
    checks = MobileChecker.check_viewport(html)
    assert len(checks) == 1
    assert checks[0].passed is True

def test_mobile_check_viewport_missing():
    html = '<html><head></head><body></body></html>'
    checks = MobileChecker.check_viewport(html)
    assert len(checks) == 1
    assert checks[0].passed is False
    assert checks[0].severity == "critical"

def test_mobile_analyze_page():
    html = '''
    <html><head><meta name="viewport" content="width=device-width, initial-scale=1"></head>
    <body>
    <img src="photo.jpg" alt="Photo">
    <h1>Title</h1>
    <p>Content</p>
    </body></html>
    '''
    result = MobileChecker.analyze_page(html)
    assert result["mobile_friendly"] is True
    assert result["score"] == 100.0

def test_accessibility_images_alt():
    html = '<img src="photo.jpg"><img src="logo.png" alt="Logo">'
    issues = AccessibilityChecker.check_images_alt(html)
    assert len(issues) == 1
    assert issues[0].type == "missing_alt"
    assert issues[0].severity == "critical"

def test_accessibility_heading_structure():
    html = '<h1>Title</h1><h3>Subtitle</h3><h2>Section</h2>'
    issues = AccessibilityChecker.check_heading_structure(html)
    assert len(issues) > 0
    assert any(i.type == "skipped_heading" for i in issues)

def test_accessibility_multiple_h1():
    html = '<h1>Title 1</h1><h1>Title 2</h1>'
    issues = AccessibilityChecker.check_heading_structure(html)
    assert any(i.type == "multiple_h1" for i in issues)

def test_accessibility_analyze_page():
    html = '''
    <html><body>
    <h1>Main Title</h1>
    <img src="photo.jpg" alt="A photo">
    <form><input type="text" aria-label="Name"></form>
    </body></html>
    '''
    result = AccessibilityChecker.analyze_page(html)
    assert result["total_issues"] == 0
    assert result["score"] == 100

def test_accessibility_score_penalty():
    html = '<img src="photo.jpg"><img src="logo.png">'
    result = AccessibilityChecker.analyze_page(html)
    assert result["critical"] == 2
    assert result["score"] < 100

def test_ranking_factors():
    mobile = RankingFactors.mobile_first_indexing()
    assert mobile["enabled"] is True
    assert "viewport" in str(mobile).lower()

    a11y = RankingFactors.accessibility_ranking()
    assert a11y["is_ranking_factor"] is True
    assert "WCAG" in a11y["wcag_level"]

def test_generate_checklist():
    checklist = RankingFactors.generate_checklist()
    assert len(checklist) > 0
    assert any("viewport" in item.lower() for item in checklist)
    assert any("alt" in item.lower() for item in checklist)
