"""HTTP caching, CDN configuration, and cache strategy tools."""
import re
import time
from dataclasses import dataclass, field
from urllib.parse import urlparse


@dataclass
class CacheHeaders:
    """HTTP cache headers."""
    cache_control: str = None
    etag: str = None
    last_modified: str = None
    expires: str = None
    vary: str = None
    age: int = None

    def to_dict(self) -> dict:
        result = {}
        if self.cache_control:
            result["Cache-Control"] = self.cache_control
        if self.etag:
            result["ETag"] = self.etag
        if self.last_modified:
            result["Last-Modified"] = self.last_modified
        if self.expires:
            result["Expires"] = self.expires
        if self.vary:
            result["Vary"] = self.vary
        if self.age is not None:
            result["Age"] = str(self.age)
        return result


@dataclass
class CacheDirective:
    """A single cache directive."""
    name: str  # max-age, s-maxage, public, private, no-cache, no-store, must-revalidate, immutable
    value: str = None

    def __str__(self) -> str:
        return f"{self.name}={self.value}" if self.value else self.name


class CacheAnalyzer:
    """Analyze HTTP caching configuration."""

    @staticmethod
    def parse_cache_control(header: str) -> list[CacheDirective]:
        """Parse Cache-Control header into directives."""
        if not header:
            return []
        directives = []
        for part in header.split(","):
            part = part.strip()
            if "=" in part:
                name, value = part.split("=", 1)
                directives.append(CacheDirective(name.strip(), value.strip()))
            else:
                directives.append(CacheDirective(part))
        return directives

    @staticmethod
    def analyze_headers(headers: dict) -> list[dict]:
        """Analyze cache headers for issues."""
        issues = []
        cache_control = headers.get("Cache-Control", "")
        etag = headers.get("ETag")
        expires = headers.get("Expires")

        directives = CacheAnalyzer.parse_cache_control(cache_control)
        directive_names = {d.name for d in directives}

        # Check for no-store
        if "no-store" in directive_names:
            issues.append({
                "severity": "info",
                "type": "no_store",
                "issue": "Resource has no-store — not cached anywhere",
                "recommendation": "Use for sensitive/dynamic content only"
            })

        # Check for missing max-age
        if not any(d.name == "max-age" for d in directives) and "no-cache" not in directive_names:
            issues.append({
                "severity": "medium",
                "type": "no_max_age",
                "issue": "Missing max-age directive",
                "recommendation": "Add max-age for browser caching"
            })

        # Check for missing ETag
        if not etag and "no-cache" not in directive_names:
            issues.append({
                "severity": "low",
                "type": "no_etag",
                "issue": "Missing ETag for cache validation",
                "recommendation": "Add ETag for conditional requests"
            })

        # Check for missing CDN caching
        if not any(d.name == "s-maxage" for d in directives):
            issues.append({
                "severity": "info",
                "type": "no_cdn_cache",
                "issue": "No s-maxage — CDN may not cache",
                "recommendation": "Add s-maxage for CDN caching"
            })

        # Check for stale-while-revalidate (skip for immutable assets)
        if "immutable" not in directive_names:
            if not any(d.name == "stale-while-revalidate" for d in directives):
                if any(d.name == "max-age" for d in directives):
                    issues.append({
                        "severity": "info",
                        "type": "no_swr",
                        "issue": "No stale-while-revalidate",
                        "recommendation": "Add stale-while-revalidate for better UX"
                    })

        # Check for immutable on versioned assets
        if "immutable" not in directive_names:
            if any(d.name == "max-age" for d in directives):
                max_age_dir = next(d for d in directives if d.name == "max-age")
                if max_age_dir.value and int(max_age_dir.value) > 31536000:
                    issues.append({
                        "severity": "low",
                        "type": "no_immutable",
                        "issue": "Long max-age without immutable",
                        "recommendation": "Add immutable for versioned assets"
                    })

        return issues

    @staticmethod
    def recommend_cache_strategy(resource_type: str, is_versioned: bool = False,
                                 is_sensitive: bool = False) -> dict:
        """Recommend cache strategy for a resource."""
        if is_sensitive:
            return {
                "cache_control": "no-store, no-cache, must-revalidate",
                "cdn_cache": False,
                "browser_cache": False,
                "reason": "Sensitive content — never cache"
            }

        if resource_type == "html":
            return {
                "cache_control": "public, max-age=0, must-revalidate",
                "cdn_cache": "s-maxage=60",
                "browser_cache": "must-revalidate",
                "reason": "HTML should be fresh but CDN can cache briefly"
            }

        if resource_type in ["css", "js"]:
            if is_versioned:
                return {
                    "cache_control": "public, max-age=31536000, immutable",
                    "cdn_cache": "s-maxage=31536000",
                    "browser_cache": "max-age=31536000, immutable",
                    "reason": "Versioned assets can be cached forever"
                }
            return {
                "cache_control": "public, max-age=3600, must-revalidate",
                "cdn_cache": "s-maxage=3600",
                "browser_cache": "max-age=3600",
                "reason": "Non-versioned assets need revalidation"
            }

        if resource_type == "image":
            if is_versioned:
                return {
                    "cache_control": "public, max-age=31536000, immutable",
                    "cdn_cache": "s-maxage=31536000",
                    "browser_cache": "max-age=31536000, immutable",
                    "reason": "Versioned images cached forever"
                }
            return {
                "cache_control": "public, max-age=86400, stale-while-revalidate=86400",
                "cdn_cache": "s-maxage=86400",
                "browser_cache": "max-age=86400",
                "reason": "Images can be cached with SWR"
            }

        if resource_type == "font":
            return {
                "cache_control": "public, max-age=31536000, immutable",
                "cdn_cache": "s-maxage=31536000",
                "browser_cache": "max-age=31536000, immutable",
                "reason": "Fonts rarely change — cache forever"
            }

        return {
            "cache_control": "public, max-age=3600",
            "cdn_cache": "s-maxage=3600",
            "browser_cache": "max-age=3600",
            "reason": "Default caching strategy"
        }


class CDNConfig:
    """CDN configuration generator."""

    @staticmethod
    def generate_nginx_cdn_config(domain: str, upstream: str,
                                  cache_paths: list[str] = None) -> str:
        """Generate Nginx CDN configuration."""
        cache_paths = cache_paths or ["/static/", "/images/", "/fonts/"]
        config = f"""# CDN Configuration for {domain}
upstream backend {{
    server {upstream};
}}

proxy_cache_path /var/cache/nginx levels=1:2 keys_zone=cdn_cache:100m
                 max_size=10g inactive=60m use_temp_path=off;

server {{
    listen 80;
    server_name {domain};

    # Cache static assets
"""
        for path in cache_paths:
            config += f"""
    location {path} {{
        proxy_pass http://backend;
        proxy_cache cdn_cache;
        proxy_cache_valid 200 1h;
        proxy_cache_valid 404 1m;
        add_header X-Cache-Status $upstream_cache_status;
        expires 1h;
    }}
"""
        config += """
    # Don't cache HTML
    location / {
        proxy_pass http://backend;
        proxy_cache off;
        add_header Cache-Control "no-cache";
    }
}
"""
        return config

    @staticmethod
    def generate_cloudflare_rules(domain: str) -> list[dict]:
        """Generate Cloudflare cache rules."""
        return [
            {
                "name": "Cache Static Assets",
                "expression": f'(http.host eq "{domain}" and (http.request.uri.path contains "/static/" or http.request.uri.path contains "/images/" or http.request.uri.path contains "/fonts/"))',
                "action": "cache",
                "edge_ttl": {"mode": "override_origin", "default": 86400},
                "browser_ttl": {"mode": "override_origin", "default": 86400}
            },
            {
                "name": "Bypass HTML Cache",
                "expression": f'(http.host eq "{domain}" and http.request.uri.path eq "/")',
                "action": "bypass",
                "edge_ttl": {"mode": "bypass"}
            },
            {
                "name": "Cache Versioned Assets",
                "expression": f'(http.host eq "{domain}" and http.request.uri.path contains "/assets/")',
                "action": "cache",
                "edge_ttl": {"mode": "override_origin", "default": 31536000},
                "browser_ttl": {"mode": "override_origin", "default": 31536000}
            }
        ]

    @staticmethod
    def generate_vercel_config() -> dict:
        """Generate Vercel cache headers config."""
        return {
            "headers": [
                {
                    "source": "/static/(.*)",
                    "headers": [
                        {"key": "Cache-Control", "value": "public, max-age=31536000, immutable"}
                    ]
                },
                {
                    "source": "/images/(.*)",
                    "headers": [
                        {"key": "Cache-Control", "value": "public, max-age=86400, stale-while-revalidate=86400"}
                    ]
                },
                {
                    "source": "/fonts/(.*)",
                    "headers": [
                        {"key": "Cache-Control", "value": "public, max-age=31536000, immutable"}
                    ]
                },
                {
                    "source": "/(.*)",
                    "headers": [
                        {"key": "Cache-Control", "value": "public, max-age=0, must-revalidate"}
                    ]
                }
            ]
        }


class CacheValidator:
    """Validate cache configuration."""

    @staticmethod
    def validate_etag(etag: str, if_none_match: str) -> bool:
        """Check if ETag matches If-None-Match header."""
        if not etag or not if_none_match:
            return False
        # Handle weak ETags
        etag_clean = etag.lstrip("W/")
        inm_clean = if_none_match.lstrip("W/")
        return etag_clean.strip('"') == inm_clean.strip('"')

    @staticmethod
    def validate_last_modified(last_modified: str, if_modified_since: str) -> bool:
        """Check if resource modified since If-Modified-Since."""
        if not last_modified or not if_modified_since:
            return False
        try:
            from email.utils import parsedate_to_datetime
            last_mod = parsedate_to_datetime(last_modified)
            since = parsedate_to_datetime(if_modified_since)
            return last_mod <= since
        except Exception:
            return False
