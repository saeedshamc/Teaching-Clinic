import sys, os, json; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from audit_tools import *

def test_lighthouse_audit():
    audit = LighthouseAudit(
        id="first-contentful-paint",
        title="First Contentful Paint",
        description="FCP metric",
        score=0.85,
        numeric_value=2500,
        numeric_unit="millisecond"
    )
    assert audit.rating == "needs_improvement"
    data = audit.to_dict()
    assert data["id"] == "first-contentful-paint"

def test_lighthouse_report():
    report = LighthouseReport(
        url="https://example.com",
        fetch_time="2024-01-01T00:00:00Z",
        lighthouse_version="10.0.0",
        categories={
            "performance": {"score": 0.85},
            "accessibility": {"score": 0.95},
            "best-practices": {"score": 0.90},
            "seo": {"score": 0.92},
        },
        audits={
            "largest-contentful-paint": {
                "title": "LCP", "score": 0.8,
                "numericValue": 3000, "numericUnit": "millisecond"
            }
        }
    )
    assert report.performance_score == 0.85
    assert report.seo_score == 0.92

def test_get_audit():
    report = LighthouseReport(
        url="https://example.com", fetch_time="2024-01-01", lighthouse_version="10.0.0",
        categories={}, audits={
            "largest-contentful-paint": {"title": "LCP", "score": 0.8, "numericValue": 3000}
        }
    )
    audit = report.get_audit("largest-contentful-paint")
    assert audit is not None
    assert audit.title == "LCP"
    assert audit.score == 0.8

def test_get_failed_audits():
    report = LighthouseReport(
        url="https://example.com", fetch_time="2024-01-01", lighthouse_version="10.0.0",
        categories={}, audits={
            "good-audit": {"title": "Good", "score": 1.0},
            "bad-audit": {"title": "Bad", "score": 0.3},
            "medium-audit": {"title": "Medium", "score": 0.7},
        }
    )
    failed = report.get_failed_audits()
    assert len(failed) == 2
    assert failed[0].score == 0.3  # sorted by score

def test_analyze_lighthouse():
    report = LighthouseReport(
        url="https://example.com", fetch_time="2024-01-01", lighthouse_version="10.0.0",
        categories={
            "performance": {"score": 0.85},
            "accessibility": {"score": 0.95},
            "best-practices": {"score": 0.90},
            "seo": {"score": 0.92},
        },
        audits={
            "largest-contentful-paint": {"title": "LCP", "score": 0.8, "numericValue": 3000, "displayValue": "3 s"},
        }
    )
    analysis = AuditAnalyzer.analyze_lighthouse(report)
    assert "scores" in analysis
    assert "key_metrics" in analysis
    assert "LCP" in analysis["key_metrics"]

def test_lighthouse_config():
    config = AuditAnalyzer.generate_lighthouse_config()
    assert "ci" in config
    assert "collect" in config["ci"]
    assert "assert" in config["ci"]
    assert "categories:performance" in config["ci"]["assert"]["assertions"]

def test_webpagetest_result():
    wpt = WebPageTestResult(
        url="https://example.com",
        test_id="test123",
        first_view={
            "msFirstByte": 200,
            "msStartRender": 800,
            "msLoad": 2500,
            "msDOMContentLoaded": 1500,
            "msFullyLoaded": 4000,
        }
    )
    assert wpt.ttfb == 200
    assert wpt.load_time == 2500

def test_analyze_webpagetest():
    wpt = WebPageTestResult(
        url="https://example.com", test_id="test123",
        first_view={"msFirstByte": 200, "msStartRender": 800, "msLoad": 2500}
    )
    result = AuditAnalyzer.analyze_webpagetest(wpt)
    assert result["performance_grade"] in ["A", "B", "C", "D", "F"]
    assert result["first_view"]["ttfb"] == 200

def test_compare_runs():
    reports = [
        LighthouseReport(url="https://example.com", fetch_time="t1", lighthouse_version="10",
                        categories={"performance": {"score": 0.8}}, audits={}),
        LighthouseReport(url="https://example.com", fetch_time="t2", lighthouse_version="10",
                        categories={"performance": {"score": 0.9}}, audits={}),
    ]
    comparison = AuditAnalyzer.compare_runs(reports)
    assert comparison["runs"] == 2
    assert "average_scores" in comparison
    assert "performance" in comparison["average_scores"]
