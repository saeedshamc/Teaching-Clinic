import sys, os, json; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from js_seo import *

def test_js_resource():
    js = JSResource(url="app.js", type="script", size=100000, is_defer=True)
    data = js.to_dict()
    assert data["url"] == "app.js"
    assert data["is_defer"] is True

def test_js_seo_analyzer_good_html():
    html = '''
    <html><head>
    <title>Test Page</title>
    <meta name="description" content="Test description">
    <script type="application/ld+json">{"@type":"WebPage"}</script>
    </head><body>
    <h1>Welcome to our site</h1>
    <p>This is a substantial amount of content that should be in the initial HTML for SEO purposes. It contains enough text to pass the 100 character minimum check that we have implemented.</p>
    <noscript>Please enable JavaScript</noscript>
    </body></html>
    '''
    result = JSSEOAnalyzer.analyze_html(html)
    assert result["has_content_in_html"] is True
    assert result["js_required"] is False

def test_js_seo_analyzer_empty_html():
    html = '<html><head><title>Test</title></head><body><div id="app"></div><script src="app.js"></script></body></html>'
    result = JSSEOAnalyzer.analyze_html(html)
    assert result["has_content_in_html"] is False
    assert result["js_required"] is True
    assert any(i["type"] == "empty_html" for i in result["issues"])

def test_hydration_mismatch():
    server_html = '<html><body><h1>Hello World This Is Server</h1><p>Server rendered content with substantial text for comparison purposes here</p></body></html>'
    client_html = '<html><body><h1>Completely Different Title</h1><p>Client side rendered content with entirely different wording for this test case</p></body></html>'
    issues = JSSEOAnalyzer.check_hydration_mismatches(server_html, client_html)
    assert len(issues) > 0

def test_hydration_match():
    html = '<html><body><h1>Hello World</h1><p>This is the same content in both server and client renders</p></body></html>'
    issues = JSSEOAnalyzer.check_hydration_mismatches(html, html)
    assert len(issues) == 0

def test_dynamic_rendering_config():
    config = JSSEOAnalyzer.generate_dynamic_rendering_config()
    assert "user_agents" in config
    assert "Googlebot" in config["user_agents"]
    assert "middleware" in config

def test_prerender_middleware():
    middleware = JSSEOAnalyzer.generate_prerender_middleware()
    assert "googlebot" in middleware.lower()
    assert "middleware" in middleware

def test_js_seo_issues():
    html = '''
    <html><body>
    <script>
    document.title = "Dynamic Title";
    fetch('/api/data').then(r => r.json()).then(data => {
      document.getElementById('content').innerHTML = data.html;
    });
    </script>
    <div id="content"></div>
    </body></html>
    '''
    issues = JSSEOAnalyzer.check_js_seo_issues(html)
    assert len(issues) > 0
    types = [i["type"] for i in issues]
    assert "js_title" in types or "async_content" in types

def test_hydration_strategy():
    full = JSSHydration.analyze_hydration_strategy("full")
    assert full["seo"] == "good"
    assert full["performance"] == "slow"

def test_hydration_checklist():
    checklist = JSSHydration.generate_hydration_checklist()
    assert len(checklist) > 0
    assert any("hydration" in item.lower() for item in checklist)
