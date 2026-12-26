import sys, os, json; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from image_optimizer import *

def test_detect_format():
    assert ImageOptimizer.detect_format("image.jpg") == "jpeg"
    assert ImageOptimizer.detect_format("image.png") == "png"
    assert ImageOptimizer.detect_format("image.webp") == "webp"
    assert ImageOptimizer.detect_format("image.avif") == "avif"
    assert ImageOptimizer.detect_format("image.svg") == "svg"

def test_image_info_aspect_ratio():
    img = ImageInfo(url="test.jpg", width=800, height=600)
    assert img.aspect_ratio == pytest.approx(1.333, rel=0.01)

def test_analyze_image_old_format():
    img = ImageInfo(url="photo.jpg", format="jpeg", file_size=300000)
    issues = ImageOptimizer.analyze_image(img)
    assert any(i["type"] == "old_format" for i in issues)

def test_analyze_image_large_file():
    img = ImageInfo(url="photo.webp", format="webp", file_size=600000)
    issues = ImageOptimizer.analyze_image(img)
    assert any(i["type"] == "large_file" for i in issues)

def test_analyze_image_good():
    img = ImageInfo(url="photo.webp", format="webp", file_size=50000, width=800, height=600)
    issues = ImageOptimizer.analyze_image(img)
    assert len(issues) == 0

def test_generate_srcset():
    srcset = ImageOptimizer.generate_srcset([320, 640, 960], "hero")
    assert "320w" in srcset
    assert "640w" in srcset
    assert "960w" in srcset

def test_generate_sizes():
    breakpoints = [
        {"min_width": 1200, "size": "50vw"},
        {"min_width": 768, "size": "75vw"},
        {"min_width": 0, "size": "100vw"},
    ]
    sizes = ImageOptimizer.generate_sizes(breakpoints)
    assert "50vw" in sizes
    assert "75vw" in sizes
    assert "100vw" in sizes

def test_should_lazy_load():
    assert ImageOptimizer.should_lazy_load(0, is_lcp=False) is False
    assert ImageOptimizer.should_lazy_load(5, is_lcp=True) is False
    assert ImageOptimizer.should_lazy_load(5, is_lcp=False) is True

def test_estimate_savings():
    result = ImageOptimizer.estimate_savings(100000, "webp")
    assert result["estimated_size"] == 75000
    assert result["savings_pct"] == 25.0

def test_responsive_image_generator():
    html = ResponsiveImageGenerator.generate_picture_element(
        base_url="hero",
        alt="Hero image",
        widths=[320, 640, 960],
        formats=["avif", "webp"],
        loading="lazy"
    )
    assert "<picture>" in html
    assert "image/avif" in html
    assert "image/webp" in html
    assert 'loading="lazy"' in html
    assert 'alt="Hero image"' in html

def test_image_analyzer_extract():
    html = '''
    <img src="photo.jpg" width="800" height="600" loading="lazy">
    <img src="logo.png" width="200" height="100">
    '''
    images = ImageAnalyzer.extract_images(html)
    assert len(images) == 2
    assert images[0].url == "photo.jpg"
    assert images[0].width == 800
    assert images[0].is_optimized is True

def test_image_analyzer_page():
    html = '<img src="photo.jpg"><img src="logo.png">'
    result = ImageAnalyzer.analyze_page(html)
    assert result["total_images"] == 2
    assert result["issue_count"] > 0
