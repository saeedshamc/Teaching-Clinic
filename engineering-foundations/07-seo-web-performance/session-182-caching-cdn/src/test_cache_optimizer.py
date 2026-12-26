import sys, os, json; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from cache_optimizer import *

def test_parse_cache_control():
    directives = CacheAnalyzer.parse_cache_control("public, max-age=3600, immutable")
    assert len(directives) == 3
    assert any(d.name == "max-age" and d.value == "3600" for d in directives)
    assert any(d.name == "immutable" for d in directives)

def test_analyze_headers_good():
    headers = {
        "Cache-Control": "public, max-age=31536000, immutable, s-maxage=31536000",
        "ETag": "\"abc123\"",
    }
    issues = CacheAnalyzer.analyze_headers(headers)
    assert len(issues) == 0

def test_analyze_headers_no_cache():
    headers = {"Cache-Control": "no-store"}
    issues = CacheAnalyzer.analyze_headers(headers)
    assert any(i["type"] == "no_store" for i in issues)

def test_analyze_headers_missing_max_age():
    headers = {"Cache-Control": "public"}
    issues = CacheAnalyzer.analyze_headers(headers)
    assert any(i["type"] == "no_max_age" for i in issues)

def test_recommend_cache_strategy_html():
    strategy = CacheAnalyzer.recommend_cache_strategy("html")
    assert "max-age=0" in strategy["cache_control"]
    assert strategy["cdn_cache"] == "s-maxage=60"

def test_recommend_cache_strategy_versioned():
    strategy = CacheAnalyzer.recommend_cache_strategy("js", is_versioned=True)
    assert "immutable" in strategy["cache_control"]
    assert "31536000" in strategy["cache_control"]

def test_recommend_cache_strategy_sensitive():
    strategy = CacheAnalyzer.recommend_cache_strategy("html", is_sensitive=True)
    assert "no-store" in strategy["cache_control"]
    assert strategy["cdn_cache"] is False

def test_generate_nginx_cdn_config():
    config = CDNConfig.generate_nginx_cdn_config("example.com", "127.0.0.1:8000")
    assert "example.com" in config
    assert "proxy_cache" in config
    assert "location /static/" in config

def test_generate_cloudflare_rules():
    rules = CDNConfig.generate_cloudflare_rules("example.com")
    assert len(rules) == 3
    assert rules[0]["action"] == "cache"
    assert rules[1]["action"] == "bypass"

def test_generate_vercel_config():
    config = CDNConfig.generate_vercel_config()
    assert "headers" in config
    assert len(config["headers"]) == 4

def test_validate_etag():
    assert CacheValidator.validate_etag("\"abc123\"", "\"abc123\"") is True
    assert CacheValidator.validate_etag("\"abc123\"", "\"xyz789\"") is False
    assert CacheValidator.validate_etag("W/\"abc123\"", "\"abc123\"") is True
