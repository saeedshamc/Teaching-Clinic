import sys, os, json; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from cwv import *

def test_metric_value_rating_good():
    m = MetricValue("LCP", 2000)
    assert m.rating == "good"
    assert m.unit == "ms"

def test_metric_value_rating_needs_improvement():
    m = MetricValue("LCP", 3000)
    assert m.rating == "needs_improvement"

def test_metric_value_rating_poor():
    m = MetricValue("LCP", 5000)
    assert m.rating == "poor"

def test_cls_rating():
    good = MetricValue("CLS", 0.05, unit="")
    assert good.rating == "good"
    poor = MetricValue("CLS", 0.3, unit="")
    assert poor.rating == "poor"

def test_cwv_report_overall_rating():
    report = CWVAnalyzer.analyze_page(
        url="https://example.com",
        lcp=2000, inp=150, cls=0.05,
        fcp=1500, ttfb=600
    )
    assert report.overall_rating == "good"
    assert report.passing is True

def test_cwv_report_poor():
    report = CWVAnalyzer.analyze_page(
        url="https://example.com",
        lcp=5000, inp=600, cls=0.3
    )
    assert report.overall_rating == "poor"
    assert report.passing is False

def test_field_data_analysis():
    data_points = [
        FieldDataPoint(url="/", lcp=2000, inp=150, cls=0.05),
        FieldDataPoint(url="/", lcp=2500, inp=200, cls=0.1),
        FieldDataPoint(url="/", lcp=3000, inp=250, cls=0.15),
        FieldDataPoint(url="/", lcp=3500, inp=300, cls=0.2),
        FieldDataPoint(url="/", lcp=4000, inp=350, cls=0.25),
    ]
    result = CWVAnalyzer.analyze_field_data(data_points)
    assert result["sample_size"] == 5
    assert "p75" in result
    assert result["p75"]["LCP"]["value"] > 0
    assert result["p75"]["LCP"]["rating"] in ["good", "needs_improvement", "poor"]

def test_recommendations():
    report = CWVAnalyzer.analyze_page(
        url="https://example.com",
        lcp=5000, inp=600, cls=0.3, ttfb=2000
    )
    recs = CWVAnalyzer.recommendations(report)
    metrics = [r["metric"] for r in recs]
    assert "LCP" in metrics
    assert "INP" in metrics
    assert "CLS" in metrics
    assert "TTFB" in metrics

def test_compare_reports():
    before = CWVAnalyzer.analyze_page(url="/", lcp=5000, inp=600, cls=0.3)
    after = CWVAnalyzer.analyze_page(url="/", lcp=2000, inp=150, cls=0.05)
    comparison = CWVAnalyzer.compare_reports(before, after)
    assert comparison["rating_changed"] is True
    assert comparison["improvements"]["LCP"]["improved"] is True
    assert comparison["improvements"]["LCP"]["delta"] > 0

def test_thresholds():
    assert CWVThresholds.is_passing("LCP", 2000) is True
    assert CWVThresholds.is_passing("LCP", 5000) is False
    assert CWVThresholds.is_poor("LCP", 5000) is True
    assert CWVThresholds.is_poor("LCP", 2000) is False
