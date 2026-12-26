import sys, os, json; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from gsc_analytics import *

def test_gsc_property():
    prop = GSCProperty(
        property_url="https://example.com",
        verification_method="html_tag",
        verification_code="abc123"
    )
    html = prop.to_verification_html()
    assert 'google-site-verification' in html
    assert 'abc123' in html

def test_gsc_report():
    report = GSCReport(
        property_url="https://example.com",
        date_range=("2024-01-01", "2024-01-31"),
        clicks=1000, impressions=50000, ctr=2.0, position=15.5,
        pages=[{"page": "/page1", "clicks": 500, "impressions": 10000}],
        queries=[{"query": "test query", "clicks": 100, "impressions": 5000, "ctr": 2.0, "position": 10.0}]
    )
    data = report.to_dict()
    assert data["clicks"] == 1000
    assert data["impressions"] == 50000
    assert data["avg_ctr"] == 0.02

def test_ga4_property():
    ga4 = GA4Property(measurement_id="G-XXXXXXXXXX")
    gtag = ga4.to_gtag_config()
    assert "gtag.js" in gtag
    assert "G-XXXXXXXXXX" in gtag
    assert "dataLayer" in gtag

def test_seo_metric():
    metric = SEOMetric(name="Organic Clicks", value=1000, unit="clicks", trend="up", change_pct=15.5)
    data = metric.to_dict()
    assert data["name"] == "Organic Clicks"
    assert data["trend"] == "up"
    assert data["change_pct"] == 15.5

def test_gsc_analyzer():
    report = GSCReport(
        property_url="https://example.com",
        date_range=("2024-01-01", "2024-01-31"),
        clicks=1000, impressions=50000, ctr=2.0, position=15.5,
        queries=[
            {"query": "high impression low ctr", "clicks": 10, "impressions": 5000, "position": 5.0},
            {"query": "page 1 opportunity", "clicks": 50, "impressions": 2000, "position": 8.0},
        ]
    )
    analysis = GSCAnalyzer.analyze_performance(report)
    assert "summary" in analysis
    assert "ctr_analysis" in analysis
    assert "ctr_opportunities" in analysis["ctr_analysis"]

def test_generate_gsc_guide():
    guide = GSCAnalyzer.generate_gsc_setup_guide()
    assert "Search Console" in guide
    assert "sitemap" in guide.lower()
    assert "Verify" in guide

def test_generate_ga4_guide():
    guide = GSCAnalyzer.generate_ga4_setup_guide()
    assert "Analytics" in guide
    assert "gtag" in guide
    assert "measurement" in guide.lower()

def test_generate_dashboard_metrics():
    metrics = GSCAnalyzer.generate_seo_dashboard_metrics()
    assert len(metrics) > 0
    assert any(m.name == "Organic Clicks" for m in metrics)
    assert any(m.name == "Core Web Vitals" for m in metrics)

def test_analytics_tracker():
    code = AnalyticsTracker.generate_event_code("custom_event", {"param1": "value1"})
    assert "gtag('event'" in code
    assert "custom_event" in code
    assert "param1" in code

def test_seo_events():
    events = AnalyticsTracker.generate_seo_events()
    assert "organic_landing" in events
    assert "site_search" in events
    assert "outbound_click" in events
