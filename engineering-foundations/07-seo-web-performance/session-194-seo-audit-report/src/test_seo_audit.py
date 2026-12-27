import sys, os, json; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from seo_audit import *

def test_audit_finding():
    finding = AuditFinding(
        category="technical",
        severity="critical",
        title="Missing title",
        description="No title tag",
        fix="Add title tag"
    )
    data = finding.to_dict()
    assert data["category"] == "technical"
    assert data["severity"] == "critical"

def test_audit_score():
    score = AuditScore(
        category="technical_seo",
        score=85,
        findings=[
            AuditFinding(category="technical", severity="high", title="Issue1", description="Desc"),
            AuditFinding(category="technical", severity="medium", title="Issue2", description="Desc"),
        ]
    )
    assert score.grade == "B"
    assert score.to_dict()["critical"] == 0
    assert score.to_dict()["high"] == 1

def test_seo_audit_report():
    report = SEOAuditReport(
        url="https://example.com",
        audit_date="2024-01-01",
        scores={
            "technical": AuditScore(category="technical", score=90),
            "onpage": AuditScore(category="onpage", score=85),
        },
        recommendations=["Fix critical issues", "Improve performance"]
    )
    assert report.overall_score == 87
    assert report.overall_grade == "B"
    assert "technical" in report.scores

def test_audit_technical_seo():
    html = '<html><head><title>Test</title></head><body></body></html>'
    headers = {"robots": "index,follow", "status": 200}
    score = SEOAuditor.audit_technical_seo(html, headers)
    assert score.category == "technical_seo"
    assert score.score > 0

def test_audit_technical_seo_noindex():
    html = '<html><head><title>Test</title></head><body></body></html>'
    headers = {"robots": "noindex", "status": 200}
    score = SEOAuditor.audit_technical_seo(html, headers)
    assert score.score < 100
    assert any(f.severity == "critical" for f in score.findings)

def test_audit_onpage_seo():
    html = '''
    <html><head>
    <title>Test Page Title Here</title>
    <meta name="description" content="Test description">
    </head><body>
    <h1>Main Title</h1>
    <img src="photo.jpg" alt="Photo">
    </body></html>
    '''
    score = SEOAuditor.audit_onpage_seo(html)
    assert score.category == "onpage_seo"
    assert score.score >= 70

def test_audit_onpage_seo_missing_title():
    html = '<html><body><h1>Title</h1></body></html>'
    score = SEOAuditor.audit_onpage_seo(html)
    assert score.score < 100
    assert any(f.severity == "critical" for f in score.findings)

def test_audit_performance():
    html = '<html><body></body></html>'
    metrics = {"lcp": 2000, "cls": 0.05, "inp": 150}
    score = SEOAuditor.audit_performance(html, metrics)
    assert score.category == "performance"
    assert score.score == 100

def test_audit_performance_poor():
    html = '<html><body></body></html>'
    metrics = {"lcp": 5000, "cls": 0.3, "inp": 600}
    score = SEOAuditor.audit_performance(html, metrics)
    assert score.score < 100
    assert any(f.severity == "critical" for f in score.findings)

def test_audit_accessibility():
    html = '<html><body><h1>Title</h1><img src="photo.jpg" alt="Photo"></body></html>'
    score = SEOAuditor.audit_accessibility(html)
    assert score.category == "accessibility"
    assert score.score == 100

def test_audit_accessibility_issues():
    html = '<html><body><img src="photo.jpg"><img src="logo.png"></body></html>'
    score = SEOAuditor.audit_accessibility(html)
    assert score.score < 100
    assert any(f.severity == "high" for f in score.findings)

def test_audit_structured_data():
    html = '<html><body><script type="application/ld+json">{"@type":"Article"}</script></body></html>'
    score = SEOAuditor.audit_structured_data(html)
    assert score.category == "structured_data"
    assert score.score == 100

def test_audit_structured_data_missing():
    html = '<html><body><p>No schema</p></body></html>'
    score = SEOAuditor.audit_structured_data(html)
    assert score.score < 100

def test_generate_report():
    html = '''
    <html><head>
    <title>Test Page</title>
    <meta name="description" content="Test">
    </head><body>
    <h1>Title</h1>
    <img src="photo.jpg" alt="Photo">
    <script type="application/ld+json">{"@type":"Article"}</script>
    </body></html>
    '''
    headers = {"robots": "index,follow", "status": 200}
    metrics = {"lcp": 2000, "cls": 0.05, "inp": 150}
    
    report = SEOAuditor.generate_report("https://example.com", html, headers, metrics)
    assert report.url == "https://example.com"
    assert report.overall_score > 0
    assert report.overall_grade in ["A", "B", "C", "D", "F"]
    assert len(report.scores) == 5
    assert report.summary["total_findings"] >= 0

def test_generate_html_report():
    report = SEOAuditReport(
        url="https://example.com",
        audit_date="2024-01-01",
        scores={"technical": AuditScore(category="technical", score=90)},
        recommendations=["Fix issues"]
    )
    html = report.to_html()
    assert "SEO Audit Report" in html
    assert "example.com" in html
    assert "Grade" in html

def test_generate_json_report():
    report = SEOAuditReport(
        url="https://example.com",
        audit_date="2024-01-01",
        scores={"technical": AuditScore(category="technical", score=90)},
        recommendations=["Fix issues"]
    )
    json_str = report.to_json()
    data = json.loads(json_str)
    assert data["url"] == "https://example.com"
    assert "scores" in data
