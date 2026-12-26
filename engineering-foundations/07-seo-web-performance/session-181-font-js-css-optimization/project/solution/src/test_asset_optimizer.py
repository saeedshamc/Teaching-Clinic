import sys, os, json; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from asset_optimizer import *

def test_font_face_analysis():
    css = '''
    @font-face {
        font-family: 'MyFont';
        src: url('font.woff2') format('woff2');
        font-weight: 400;
        font-display: swap;
    }
    '''
    font = FontOptimizer.analyze_font_face(css)
    assert font is not None
    assert font.family == "MyFont"
    assert font.format == "woff2"
    assert font.weight == 400
    assert font.display == "swap"

def test_font_no_display_issue():
    font = FontInfo(family="Test", src="test.woff2", format="woff2", display=None)
    issues = FontOptimizer.check_font_issues(font)
    assert any(i["type"] == "no_font_display" for i in issues)

def test_font_preload_issue():
    font = FontInfo(family="Test", src="test.woff2", format="woff2", display="swap", preload=False)
    issues = FontOptimizer.check_font_issues(font)
    assert any(i["type"] == "no_preload" for i in issues)

def test_generate_font_face():
    font = FontInfo(family="MyFont", src="font.woff2", format="woff2", weight=400, display="swap")
    css = FontOptimizer.generate_font_face(font)
    assert "font-display: swap" in css
    assert "font-family: 'MyFont'" in css

def test_script_analysis():
    tag = '<script src="app.js" defer></script>'
    script = JSOptimizer.analyze_script(tag)
    assert script.url == "app.js"
    assert script.is_deferred is True
    assert script.is_render_blocking is False

def test_script_render_blocking():
    tag = '<script src="app.js"></script>'
    script = JSOptimizer.analyze_script(tag)
    assert script.is_render_blocking is True
    issues = JSOptimizer.check_script_issues(script)
    assert any(i["type"] == "render_blocking" for i in issues)

def test_generate_script_tag():
    tag = JSOptimizer.generate_script_tag("app.js", defer=True)
    assert "defer" in tag
    assert 'src="app.js"' in tag

def test_code_splitting_suggestion():
    result = JSOptimizer.suggest_code_splitting(600000, ["/", "/about"])
    assert "Split" in result["recommendation"]

def test_css_issues():
    css = "@import url('other.css');\n" + "a { color: red; }\n" * 150
    issues = CSSOptimizer.check_css_issues(css)
    assert any(i["type"] == "css_import" for i in issues)
    assert any(i["type"] == "large_css" for i in issues)

def test_generate_deferred_css():
    tag = CSSOptimizer.generate_deferred_css("style.css")
    assert "preload" in tag
    assert "stylesheet" in tag

def test_performance_optimizer():
    html = '''
    <html><head>
    <link rel="stylesheet" href="style.css">
    <script src="app.js"></script>
    <style>@font-face { font-family: 'X'; src: url(x.woff2); }</style>
    </head><body></body></html>
    '''
    result = PerformanceOptimizer.analyze_page(html)
    assert result["total_issues"] > 0
    assert len(result["high_priority"]) > 0
