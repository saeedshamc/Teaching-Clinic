import sys, os, json; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from nextjs_metadata import *

def test_open_graph_data():
    og = OpenGraphData(
        title="Test Page", description="Test description",
        url="https://example.com", site_name="Example",
        images=[{"url": "https://example.com/og.jpg", "width": 1200, "height": 630}]
    )
    data = og.to_dict()
    assert data["title"] == "Test Page"
    assert data["type"] == "website"
    assert data["images"][0]["url"] == "https://example.com/og.jpg"

def test_twitter_card():
    twitter = TwitterCardData(
        title="Test", description="Desc", images=["https://example.com/img.jpg"]
    )
    data = twitter.to_dict()
    assert data["card"] == "summary_large_image"
    assert data["title"] == "Test"

def test_metadata_config():
    config = MetadataConfig(
        title="Test Page", description="Test description",
        url="https://example.com/test",
        open_graph=OpenGraphData(title="Test", description="Desc", url="https://example.com/test"),
        twitter=TwitterCardData(title="Test", description="Desc")
    )
    metadata = config.to_nextjs_metadata()
    assert metadata["title"] == "Test Page"
    assert metadata["openGraph"]["title"] == "Test"
    assert metadata["twitter"]["card"] == "summary_large_image"

def test_generate_page_metadata():
    config = MetadataGenerator.generate_page_metadata(
        title="About Us", description="Learn about us",
        url="https://example.com/about", image="https://example.com/about-og.jpg"
    )
    assert config.title == "About Us"
    assert config.open_graph.images[0]["url"] == "https://example.com/about-og.jpg"

def test_generate_article_metadata():
    config = MetadataGenerator.generate_article_metadata(
        title="Python Guide", description="Learn Python",
        url="https://example.com/python-guide",
        author="John Doe", published_time="2024-01-15T10:00:00Z",
        modified_time="2024-06-20T10:00:00Z",
        image="https://example.com/python-guide.jpg",
        section="Programming", tags=["python", "tutorial"]
    )
    assert config.type == "article"
    assert config.authors[0]["name"] == "John Doe"
    assert config.category == "Programming"

def test_generate_robots_txt():
    rules = [
        {"user_agent": "*", "disallow": ["/admin/", "/private/"], "sitemap": "https://example.com/sitemap.xml"},
        {"user_agent": "Googlebot", "allow": ["/public/"]}
    ]
    robots = MetadataGenerator.generate_robots_txt(rules)
    assert "User-agent: *" in robots
    assert "Disallow: /admin/" in robots
    assert "Sitemap: https://example.com/sitemap.xml" in robots

def test_generate_sitemap_xml():
    urls = [
        {"loc": "https://example.com/", "lastmod": "2024-06-20", "changefreq": "daily", "priority": "1.0"},
        {"loc": "https://example.com/about", "lastmod": "2024-01-15", "changefreq": "monthly", "priority": "0.8"}
    ]
    xml = MetadataGenerator.generate_sitemap_xml(urls)
    assert "<urlset" in xml
    assert "<loc>https://example.com/</loc>" in xml
    assert "<lastmod>2024-06-20</lastmod>" in xml

def test_generate_metadata_file():
    config = MetadataGenerator.generate_page_metadata(
        title="Test", description="Desc", url="https://example.com"
    )
    code = MetadataGenerator.generate_metadata_file(config)
    assert "export const metadata" in code
    assert "generateMetadata" in code
