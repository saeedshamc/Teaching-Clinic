import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from sitemap import *

SAMPLE_URLS = [
    "https://example.com/",
    "https://example.com/about",
    "https://example.com/products",
    "https://example.com/contact",
]

def test_generate_sitemap():
    xml = SitemapGenerator.generate_from_urls(SAMPLE_URLS)
    assert "<?xml" in xml
    assert "urlset" in xml
    assert "example.com" in xml

def test_generate_with_metadata():
    urls = [
        SitemapURL(loc="https://example.com/page1", lastmod="2024-01-15", changefreq="weekly", priority=0.8),
        SitemapURL(loc="https://example.com/page2", lastmod="2024-01-14", changefreq="monthly", priority=0.5),
    ]
    xml = SitemapGenerator.generate(urls)
    assert "lastmod" in xml
    assert "changefreq" in xml
    assert "priority" in xml

def test_generate_with_images():
    urls = [
        SitemapURL(
            loc="https://example.com/gallery",
            images=[
                {"loc": "https://example.com/img1.jpg", "title": "Photo 1"},
                {"loc": "https://example.com/img2.jpg"},
            ]
        ),
    ]
    xml = SitemapGenerator.generate(urls)
    assert "image" in xml

def test_parse_sitemap():
    xml = SitemapGenerator.generate_from_urls(SAMPLE_URLS)
    parsed = SitemapParser.parse(xml)
    assert parsed["type"] == "urlset"
    assert len(parsed["entries"]) == 4
    assert parsed["entries"][0]["loc"] == "https://example.com/"

def test_parse_sitemap_index():
    entries = [
        SitemapIndexEntry(loc="https://example.com/sitemap-1.xml"),
        SitemapIndexEntry(loc="https://example.com/sitemap-2.xml"),
    ]
    xml = SitemapGenerator.generate([], is_index=True, sitemap_entries=entries)
    parsed = SitemapParser.parse(xml)
    assert parsed["type"] == "sitemapindex"
    assert len(parsed["entries"]) == 2

def test_validate_sitemap():
    xml = SitemapGenerator.generate_from_urls(SAMPLE_URLS)
    issues = SitemapValidator.validate(xml, base_url="https://example.com")
    critical = [i for i in issues if i["severity"] == "critical"]
    assert len(critical) == 0

def test_validate_duplicate_urls():
    urls = [SitemapURL(loc="https://example.com/page")] * 3
    xml = SitemapGenerator.generate(urls)
    issues = SitemapValidator.validate(xml)
    assert any("Duplicate" in i["issue"] for i in issues)

def test_validate_invalid_url():
    urls = [SitemapURL(loc="not-a-url")]
    xml = SitemapGenerator.generate(urls)
    issues = SitemapValidator.validate(xml)
    assert any("Invalid URL" in i["issue"] for i in issues)

def test_sitemap_index_manager():
    urls = ["https://example.com/page{}".format(i) for i in range(10)]
    result = SitemapIndexManager.generate_sitemap_set("https://example.com", urls)
    assert result["total_urls"] == 10
    assert result["sitemap_count"] == 1
    assert "index" in result
    assert len(result["sitemaps"]) == 1

def test_split_urls():
    urls = list(range(10))
    chunks = SitemapIndexManager.split_urls(urls, urls_per_sitemap=3)
    assert len(chunks) == 4
    assert chunks[0] == [0, 1, 2]
