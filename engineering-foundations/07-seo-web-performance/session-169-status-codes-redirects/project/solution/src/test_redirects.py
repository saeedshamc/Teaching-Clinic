import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from redirects import *

def test_status_analysis():
    result = StatusCodeAnalyzer.analyze(200)
    assert result["seo_impact"] == "good"
    assert result["indexable"] is True
    result2 = StatusCodeAnalyzer.analyze(301)
    assert result2["redirect"] is True
    result3 = StatusCodeAnalyzer.analyze(404)
    assert result3["seo_impact"] == "bad"

def test_redirect_status_check():
    check = StatusCodeAnalyzer.check_redirect_status(301)
    assert check["status"] == "good"
    check2 = StatusCodeAnalyzer.check_redirect_status(302)
    assert check2["status"] == "warning"

def test_validate_redirect_map():
    redirects = [
        Redirect("/old-page", "/new-page", 301),
        Redirect("/old-page", "/another-page", 301),
        Redirect("/self", "/self", 301),
    ]
    issues = RedirectValidator.validate_redirect_map(redirects)
    assert len(issues) > 0
    assert any("Duplicate" in i["issue"] for i in issues)
    assert any("Self-redirect" in i["issue"] for i in issues)

def test_build_redirect_chain():
    redirects = [
        Redirect("/a", "/b", 301),
        Redirect("/b", "/c", 301),
        Redirect("/c", "/d", 301),
    ]
    chain = RedirectChainBuilder.build_chain("/a", redirects)
    assert chain.hops == 3
    assert chain.final_url == "/d"

def test_redirect_chain_validation():
    redirects = [
        Redirect("/a", "/b", 301),
        Redirect("/b", "/a", 301),
    ]
    chain = RedirectChainBuilder.build_chain("/a", redirects)
    issues = RedirectValidator.validate_chain(chain)
    assert any("loop" in i["issue"].lower() for i in issues)

def test_meta_refresh_extract():
    html = '<html><head><meta http-equiv="refresh" content="5;url=https://example.com/new"></head></html>'
    redirect = MetaRedirect.extract(html)
    assert redirect is not None
    assert redirect["url"] == "https://example.com/new"
    assert redirect["delay"] == 5

def test_meta_refresh_check():
    html = '<meta http-equiv="refresh" content="0;url=/new">'
    issues = MetaRedirect.check(html)
    assert len(issues) > 0

def test_redirect_strategy():
    result = RedirectStrategy.recommend("http://example.com/old", "https://example.com/new", permanent=True)
    assert result["recommended_status"] == 301
    assert result["type"] == "permanent"
    http_result = RedirectStrategy.recommend("http://example.com/old", "http://example.com/new", permanent=False)
    assert http_result["recommended_status"] == 302
