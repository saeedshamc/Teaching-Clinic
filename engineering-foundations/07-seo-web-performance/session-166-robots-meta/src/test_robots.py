import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from robots import *

SAMPLE_ROBOTS = """
User-agent: *
Disallow: /admin/
Disallow: /private/
Allow: /private/public/
Crawl-delay: 10

User-agent: Googlebot
Disallow: /googlebot-only/

Sitemap: https://example.com/sitemap.xml
Sitemap: https://example.com/sitemap-images.xml
"""

def test_parse_robots():
    parser = RobotsParser(SAMPLE_ROBOTS)
    assert len(parser.sitemaps) == 2
    assert "*" in parser.crawl_delay
    assert len(parser.rules) > 0

def test_is_allowed():
    parser = RobotsParser(SAMPLE_ROBOTS)
    assert not parser.is_allowed("https://example.com/admin/panel")
    assert not parser.is_allowed("https://example.com/private/secret")
    assert parser.is_allowed("https://example.com/private/public/page")
    assert parser.is_allowed("https://example.com/public/page")

def test_agent_specific_rules():
    parser = RobotsParser(SAMPLE_ROBOTS)
    assert not parser.is_allowed("https://example.com/googlebot-only/page", "Googlebot")
    assert parser.is_allowed("https://example.com/googlebot-only/page", "Bingbot")

def test_generate_robots():
    rules = [
        {"user_agent": "*", "disallow": ["/admin/", "/private/"], "allow": ["/"]},
    ]
    content = RobotsGenerator.generate(rules, sitemaps=["https://example.com/sitemap.xml"])
    assert "User-agent: *" in content
    assert "Disallow: /admin/" in content
    assert "Sitemap: https://example.com/sitemap.xml" in content

def test_meta_robots_parse():
    directives = MetaRobots.parse("noindex,nofollow")
    assert "noindex" in directives or directives.get("noindex") is not None
    assert not MetaRobots.is_indexable(directives)
    assert not MetaRobots.is_followable(directives)

def test_meta_robots_generate():
    content = MetaRobots.generate({"noindex": True, "nofollow": True})
    assert "noindex" in content.lower()
    assert "nofollow" in content.lower()

def test_x_robots_tag():
    header = "noindex, nofollow"
    directives = XRobotsTag.parse(header)
    assert "noindex" in directives or directives.get("noindex") is not None
    rebuilt = XRobotsTag.build(directives)
    assert "noindex" in rebuilt.lower()

def test_robots_validation():
    bad_robots = """
    User-agent: *
    Disallow: /
    Disallow: /
    """
    issues = RobotsValidator.validate(bad_robots)
    assert len(issues) > 0
    assert any("entire site" in i["issue"].lower() or "duplicate" in i["issue"].lower() for i in issues)

def test_robots_sitemaps():
    parser = RobotsParser(SAMPLE_ROBOTS)
    sitemaps = parser.get_sitemaps()
    assert len(sitemaps) == 2
    assert all("sitemap" in s.lower() for s in sitemaps)
