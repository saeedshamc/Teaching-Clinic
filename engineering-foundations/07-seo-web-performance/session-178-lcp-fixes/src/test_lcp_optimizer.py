import sys, os, json; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from lcp_optimizer import *

def test_identify_lcp_element_img():
    html = '<html><body><img src="hero.jpg" alt="Hero"><p>Content</p></body></html>'
    element = LCPOptimizer.identify_lcp_element(html)
    assert element is not None
    assert element.element_type == "img"
    assert element.url == "hero.jpg"

def test_identify_lcp_element_background():
    html = '<div style="background-image: url(\"bg.jpg\")"></div>'
    element = LCPOptimizer.identify_lcp_element(html)
    assert element is not None
    assert element.element_type == "div_background"

def test_identify_lcp_element_none():
    html = '<html><body><p>No images</p></body></html>'
    element = LCPOptimizer.identify_lcp_element(html)
    assert element is None

def test_analyze_resources():
    html = '''
    <html><head>
    <link rel="stylesheet" href="style.css">
    <script src="app.js"></script>
    <link rel="preload" as="image" href="hero.webp">
    </head><body>
    <img src="photo.jpg">
    <img src="logo.png">
    </body></html>
    '''
    resources = LCPOptimizer.analyze_resources(html)
    types = [r.type for r in resources]
    assert "image" in types
    assert "script" in types
    assert "stylesheet" in types
    assert "preload" in types

def test_lcp_image_optimization_check():
    element = LCPElement(element_type="img", url="image.png", is_above_fold=True)
    issues = LCPOptimizer.check_lcp_image_optimization(element)
    # Should warn about non-webp format
    assert any("modern format" in i["issue"] for i in issues)

def test_lcp_image_optimization_webp():
    element = LCPElement(element_type="img", url="image.webp", is_above_fold=True)
    issues = LCPOptimizer.check_lcp_image_optimization(element)
    # Should not warn about format
    assert not any("modern format" in i["issue"] for i in issues)

def test_generate_lcp_recommendations():
    recs = LCPOptimizer.generate_lcp_recommendations(lcp_value=4000, ttfb=1500)
    assert len(recs) > 0
    assert any(r["category"] == "image" for r in recs)
    assert any(r["category"] == "server" for r in recs)

def test_lcp_analyzer_full():
    html = '<img src="hero.jpg" alt="Hero">'
    result = LCPAnalyzer.analyze(html, lcp_value=3000, ttfb=1000)
    assert result["lcp_value"] == 3000
    assert result["lcp_rating"] == "needs_improvement"
    assert result["lcp_element"] is not None
    assert len(result["recommendations"]) > 0

def test_image_optimizer_lazy_load():
    assert ImageOptimizer.should_lazy_load("img.jpg", position=0) is False
    assert ImageOptimizer.should_lazy_load("img.jpg", position=5) is True

def test_image_optimizer_srcset():
    sizes = ImageOptimizer.get_srcset_sizes(viewport_width=1000)
    assert len(sizes) > 0
    assert all(s <= 2000 for s in sizes)

def test_image_optimizer_estimate_savings():
    result = ImageOptimizer.estimate_savings(100000, "webp")
    assert result["estimated_size"] < 100000
    assert result["savings_bytes"] > 0
    assert result["savings_pct"] > 0
