import sys, os, json; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from nextjs_sitemap_og import *

def test_sitemap_entry():
    entry = SitemapEntry(
        url="https://example.com/page",
        lastmod="2024-06-20",
        changefreq="weekly",
        priority=0.8,
        images=["https://example.com/img.jpg"]
    )
    xml = entry.to_xml()
    assert "<loc>https://example.com/page</loc>" in xml
    assert "<lastmod>2024-06-20</lastmod>" in xml
    assert "<changefreq>weekly</changefreq>" in xml
    assert "<priority>0.8</priority>" in xml
    assert "<image:loc>" in xml

def test_sitemap_config():
    config = SitemapConfig(base_url="https://example.com")
    config.add_entry("https://example.com/", lastmod="2024-06-20", priority=1.0)
    config.add_entry("https://example.com/about", lastmod="2024-01-15", priority=0.8)
    xml = config.to_xml()
    assert "<urlset" in xml
    assert "https://example.com/" in xml
    assert "https://example.com/about" in xml

def test_sitemap_index():
    config = SitemapConfig(base_url="https://example.com")
    index = config.to_sitemap_index([
        "https://example.com/sitemap-pages.xml",
        "https://example.com/sitemap-posts.xml"
    ])
    assert "<sitemapindex" in index
    assert "sitemap-pages.xml" in index

def test_og_image_config():
    config = OGImageConfig(
        title="My Blog Post",
        description="A great article",
        site_name="My Blog",
        background_color="#1a1a2e",
        text_color="#ffffff"
    )
    code = config.to_nextjs_code()
    assert "ImageResponse" in code
    assert "My Blog Post" in code
    assert "opengraph-image" in code

def test_og_image_generator_static():
    config = OGImageGenerator.generate_static_og_config(
        title="Test Page", description="Test description",
        image_url="https://example.com/og.jpg"
    )
    assert config["openGraph"]["images"][0]["url"] == "https://example.com/og.jpg"

def test_og_image_generator_dynamic():
    code = OGImageGenerator.generate_dynamic_og_route()
    assert "opengraph-image" in code
    assert "getPost" in code
    assert "ImageResponse" in code

def test_sitemap_generator():
    posts = [
        {"slug": "post-1", "updatedAt": "2024-06-20"},
        {"slug": "post-2", "updatedAt": "2024-05-15"},
    ]
    code = SitemapGenerator.generate_app_sitemap(posts, "https://example.com")
    assert "sitemap.ts" in code
    assert "post-1" in code
    assert "MetadataRoute.Sitemap" in code

def test_metadata_files():
    robots = MetadataFiles.generate_robots_ts("https://example.com")
    assert "robots.ts" in robots
    assert "userAgent" in robots
    assert "sitemap" in robots

    manifest = MetadataFiles.generate_manifest_ts()
    assert "manifest.ts" in manifest
    assert "name" in manifest
