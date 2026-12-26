import sys, os, json; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from rendering import *

def test_rendering_config():
    config = RenderingConfig(strategy=RenderingStrategy.ISR, revalidate_seconds=60, fallback="blocking")
    data = config.to_dict()
    assert data["strategy"] == "isr"
    assert data["revalidate"] == 60
    assert data["fallback"] == "blocking"

def test_page_metrics():
    metrics = PageMetrics(
        strategy=RenderingStrategy.SSG,
        ttfb=50, fcp=800, lcp=2000,
        seo_score=95, content_in_html=True, requires_js=False
    )
    data = metrics.to_dict()
    assert data["strategy"] == "ssg"
    assert data["seo_score"] == 95
    assert data["content_in_html"] is True

def test_recommend_strategy_blog():
    strategy = RenderingAnalyzer.recommend_strategy("blog", "weekly")
    assert strategy == RenderingStrategy.SSG

def test_recommend_strategy_news():
    strategy = RenderingAnalyzer.recommend_strategy("news", "hourly")
    assert strategy == RenderingStrategy.ISR

def test_recommend_strategy_dashboard():
    strategy = RenderingAnalyzer.recommend_strategy("dashboard", "real-time")
    assert strategy == RenderingStrategy.CSR

def test_recommend_strategy_personalized():
    strategy = RenderingAnalyzer.recommend_strategy("blog", "weekly", personalization=True)
    assert strategy == RenderingStrategy.SSR

def test_compare_strategies():
    comparison = RenderingAnalyzer.compare_strategies()
    assert "ssr" in comparison
    assert "ssg" in comparison
    assert "isr" in comparison
    assert "csr" in comparison
    assert comparison["ssg"]["seo"] == "excellent"
    assert comparison["csr"]["seo"] == "poor"

def test_seo_impact_ssr():
    impact = RenderingAnalyzer.seo_impact(RenderingStrategy.SSR)
    assert impact["seo_score"] == "excellent"
    assert impact["content_in_html"] is True
    assert len(impact["recommendations"]) > 0

def test_seo_impact_csr():
    impact = RenderingAnalyzer.seo_impact(RenderingStrategy.CSR)
    assert impact["seo_score"] == "poor"
    assert impact["content_in_html"] is False
    assert len(impact["recommendations"]) > 0

def test_performance_impact():
    perf = RenderingAnalyzer.performance_impact(RenderingStrategy.SSG)
    assert perf["performance"] == "excellent"
    assert "CDN" in perf["ttfb_range"]

def test_nextjs_configs():
    ssp = NextJSConfig.get_static_props()
    assert "getStaticProps" in ssp
    assert "props" in ssp

    ssi = NextJSConfig.get_isr_config(120)
    assert "revalidate: 120" in ssi

    rev = NextJSConfig.get_revalidate_config()
    assert "revalidate" in rev
    assert "secret" in rev
