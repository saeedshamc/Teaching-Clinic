import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from seo_performance import *

def test_metric_rating():
    good = CoreWebVitalsAnalyzer.analyze_metric("LCP", 2000)
    assert good.rating == MetricRating.GOOD
    
    needs = CoreWebVitalsAnalyzer.analyze_metric("LCP", 3000)
    assert needs.rating == MetricRating.NEEDS_IMPROVEMENT
    
    poor = CoreWebVitalsAnalyzer.analyze_metric("LCP", 5000)
    assert poor.rating == MetricRating.POOR

def test_core_web_vital_to_dict():
    v = CoreWebVital(name="LCP", value=2000, unit="ms",
                     rating=MetricRating.GOOD,
                     threshold_good=2500, threshold_poor=4000)
    data = v.to_dict()
    assert data["name"] == "LCP"
    assert data["rating"] == "good"

def test_robots_txt_check():
    content = """User-agent: *
Disallow: /admin
Disallow: /api
Sitemap: https://clinic.com/sitemap.xml"""
    checks = SEOCrawler.check_robots_txt(content)
    passed = sum(1 for c in checks if c.passed)
    assert passed >= 3

def test_meta_tags_check():
    html = """<html><head>
<title>Clinic</title>
<meta name="description" content="Best clinic">
<meta name="viewport" content="width=device-width">
<link rel="canonical" href="https://clinic.com">
<script type="application/ld+json">{}</script>
</head><body><h1>Welcome</h1></body></html>"""
    checks = SEOCrawler.check_meta_tags(html)
    assert len(checks) >= 6
    assert all(c.passed for c in checks)

def test_sitemap_check():
    xml = """<?xml version="1.0"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
<url><loc>https://clinic.com/</loc><lastmod>2024-01-01</lastmod></url>
<url><loc>https://clinic.com/about</loc></url>
</urlset>"""
    checks = SEOCrawler.check_sitemap(xml)
    assert len(checks) >= 2
    assert any(c.passed for c in checks)

def test_performance_budget():
    budget = PerformanceBudget(max_lcp=2500)
    assert budget.max_lcp == 2500
    assert budget.max_cls == 0.1

def test_page_metrics():
    metrics = PageMetrics(url="https://clinic.com", lcp=2000, inp=150, cls=0.05)
    data = metrics.to_dict()
    assert data["url"] == "https://clinic.com"
    assert data["lcp"] == 2000

def test_performance_auditor_pass():
    auditor = PerformanceAuditor()
    metrics = PageMetrics(
        url="https://clinic.com", lcp=2000, inp=150, cls=0.05,
        fcp=1500, ttfb=400, total_requests=30,
        js_bytes=300000, css_bytes=50000, image_bytes=150000
    )
    result = auditor.check_page(metrics)
    assert result["passed"] is True
    assert len(result["violations"]) == 0

def test_performance_auditor_fail():
    auditor = PerformanceAuditor()
    metrics = PageMetrics(
        url="https://clinic.com", lcp=5000, inp=600, cls=0.3,
        fcp=4000, ttfb=2000, total_requests=100,
        js_bytes=800000, css_bytes=100000, image_bytes=500000
    )
    result = auditor.check_page(metrics)
    assert result["passed"] is False
    assert len(result["violations"]) >= 5

def test_performance_summary():
    auditor = PerformanceAuditor()
    auditor.check_page(PageMetrics(url="/1", lcp=2000))
    auditor.check_page(PageMetrics(url="/2", lcp=5000))
    summary = auditor.get_summary()
    assert summary["total_pages"] == 2
    assert summary["passed"] == 1
    assert summary["failed"] == 1

def test_before_after_comparison():
    before = PageMetrics(url="/", lcp=5000, inp=400, cls=0.3, fcp=4000, ttfb=2000,
                         total_requests=80, total_bytes=2000000, js_bytes=1000000,
                         css_bytes=120000, image_bytes=500000, font_bytes=100000)
    after = PageMetrics(url="/", lcp=2000, inp=150, cls=0.05, fcp=1500, ttfb=400,
                        total_requests=30, total_bytes=800000, js_bytes=300000,
                        css_bytes=50000, image_bytes=150000, font_bytes=40000)
    
    comparison = BeforeAfterComparison.compare(before, after)
    assert comparison["url"] == "/"
    assert comparison["improvements"]["LCP"]["improved"] is True
    assert comparison["improvements"]["LCP"]["change_percent"] == -60.0
    assert comparison["overall_improvement"] == "excellent"

def test_seo_performance_auditor():
    auditor = SEOPerformanceAuditor()
    
    # SEO audit
    robots = "User-agent: *\nDisallow: /admin\nSitemap: https://clinic.com/sitemap.xml"
    html = '<html><head><title>Test</title><meta name="description" content="test"></head><body><h1>Hi</h1></body></html>'
    sitemap = '<?xml version="1.0"?><urlset><url><loc>https://clinic.com</loc></url></urlset>'
    
    seo_result = auditor.audit_seo(robots, html, sitemap)
    assert seo_result["total_checks"] > 0
    
    # Performance audit
    metrics = PageMetrics(url="/", lcp=2000, inp=150, cls=0.05, fcp=1500, ttfb=400)
    perf_result = auditor.audit_performance(metrics)
    assert perf_result["passed"] is True
    
    # Vitals
    vitals = auditor.analyze_vitals(metrics)
    assert len(vitals) == 5
    
    # Report
    report = auditor.generate_report()
    assert "seo" in report
    assert "performance" in report
    assert "core_web_vitals" in report
    assert "overall_grade" in report
    assert report["overall_grade"] in ["A", "B", "C", "D", "F"]

def test_vitals_recommendations():
    vitals = [
        CoreWebVital(name="LCP", value=5000, unit="ms",
                    rating=MetricRating.POOR,
                    threshold_good=2500, threshold_poor=4000),
        CoreWebVital(name="CLS", value=0.3, unit="score",
                    rating=MetricRating.POOR,
                    threshold_good=0.1, threshold_poor=0.25),
    ]
    recs = CoreWebVitalsAnalyzer.get_recommendations(vitals)
    assert len(recs) >= 2
    assert any("LCP" in r for r in recs)
    assert any("CLS" in r for r in recs)
