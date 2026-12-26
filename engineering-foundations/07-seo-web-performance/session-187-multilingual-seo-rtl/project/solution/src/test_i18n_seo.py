import sys, os, json; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from i18n_seo import *

def test_language_config():
    lang = LanguageConfig(code="fa-IR", name="Persian", native_name="فارسی", direction="rtl")
    data = lang.to_dict()
    assert data["code"] == "fa-IR"
    assert data["direction"] == "rtl"
    assert data["locale"] == "fa-IR"

def test_hreflang_entry():
    entry = HreflangEntry(lang="en-US", url="https://example.com/en/about")
    html = entry.to_html()
    assert 'hreflang="en-US"' in html
    assert 'href="https://example.com/en/about"' in html

def test_multilingual_page():
    page = MultilingualPage(
        path="/about",
        title="About Us",
        description="Learn about us",
        translations={
            "en-US": {"url": "https://example.com/en/about", "title": "About Us"},
            "fa-IR": {"url": "https://example.com/fa/about", "title": "درباره ما"},
        }
    )
    links = page.get_hreflang_links("https://example.com")
    assert len(links) == 3  # 2 languages + x-default
    assert any(l.lang == "x-default" for l in links)

def test_rtl_detection():
    assert RTLHelper.is_rtl("fa") is True
    assert RTLHelper.is_rtl("fa-IR") is True
    assert RTLHelper.is_rtl("ar") is True
    assert RTLHelper.is_rtl("en") is False
    assert RTLHelper.is_rtl("en-US") is False

def test_html_dir():
    assert 'dir="rtl"' in RTLHelper.get_html_dir("fa")
    assert 'dir="ltr"' in RTLHelper.get_html_dir("en")
    assert 'lang="fa"' in RTLHelper.get_html_dir("fa")

def test_flip_css_property():
    assert "margin-right" in RTLHelper.flip_css_property("margin-left", "10px", rtl=True)
    assert "margin-left" in RTLHelper.flip_css_property("margin-right", "10px", rtl=True)
    assert "margin-left" in RTLHelper.flip_css_property("margin-left", "10px", rtl=False)

def test_generate_rtl_css():
    css = RTLHelper.generate_rtl_css_overrides()
    assert '[dir="rtl"]' in css
    assert "direction: rtl" in css
    assert "text-align: right" in css

def test_hreflang_generator_nextjs():
    config = HreflangGenerator.generate_nextjs_hreflang_config()
    assert "i18n" in config
    assert "locales" in config
    assert "fa" in config

def test_hreflang_sitemap():
    entries = [
        {
            "url": "https://example.com/en/about",
            "alternates": [
                {"lang": "en-US", "url": "https://example.com/en/about"},
                {"lang": "fa-IR", "url": "https://example.com/fa/about"},
            ]
        }
    ]
    xml = HreflangGenerator.generate_hreflang_sitemap(entries)
    assert "<urlset" in xml
    assert 'hreflang="en-US"' in xml
    assert 'hreflang="fa-IR"' in xml

def test_persian_seo():
    keywords = PersianSEO.get_persian_keywords(["python", "programming"])
    assert any("چیست" in kw for kw in keywords)
    assert any("آموزش" in kw for kw in keywords)

    normalized = PersianSEO.normalize_persian_text("سلام\u0640 دنیا\u064A")
    assert "\u0640" not in normalized  # tatweel removed
    assert "\u064A" not in normalized  # Arabic yeh normalized

    meta = PersianSEO.generate_persian_meta("عنوان", "توضیحات")
    assert meta["lang"] == "fa"
    assert meta["dir"] == "rtl"
