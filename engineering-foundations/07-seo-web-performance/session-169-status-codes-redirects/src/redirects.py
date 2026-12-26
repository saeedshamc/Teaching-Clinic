"""HTTP status codes and redirect management for SEO."""
from urllib.parse import urlparse
from dataclasses import dataclass, field
from enum import Enum

class StatusCategory(Enum):
    INFORMATIONAL = "1xx"
    SUCCESS = "2xx"
    REDIRECTION = "3xx"
    CLIENT_ERROR = "4xx"
    SERVER_ERROR = "5xx"

SEO_STATUS_CODES = {
    200: {"name": "OK", "seo_impact": "good", "description": "Page exists and is indexable"},
    201: {"name": "Created", "seo_impact": "neutral", "description": "Resource created"},
    204: {"name": "No Content", "seo_impact": "neutral", "description": "No content to return"},
    301: {"name": "Moved Permanently", "seo_impact": "good", "description": "Permanent redirect — passes link equity"},
    302: {"name": "Found", "seo_impact": "warning", "description": "Temporary redirect — may not pass equity"},
    303: {"name": "See Other", "seo_impact": "neutral", "description": "Redirect after POST"},
    304: {"name": "Not Modified", "seo_impact": "good", "description": "Cached version valid"},
    307: {"name": "Temporary Redirect", "seo_impact": "warning", "description": "Temporary — method preserved"},
    308: {"name": "Permanent Redirect", "seo_impact": "good", "description": "Permanent — method preserved"},
    400: {"name": "Bad Request", "seo_impact": "bad", "description": "Malformed request"},
    401: {"name": "Unauthorized", "seo_impact": "bad", "description": "Authentication required"},
    403: {"name": "Forbidden", "seo_impact": "bad", "description": "Access denied"},
    404: {"name": "Not Found", "seo_impact": "bad", "description": "Page doesn't exist"},
    410: {"name": "Gone", "seo_impact": "bad", "description": "Permanently removed"},
    429: {"name": "Too Many Requests", "seo_impact": "neutral", "description": "Rate limited"},
    500: {"name": "Internal Server Error", "seo_impact": "bad", "description": "Server error"},
    502: {"name": "Bad Gateway", "seo_impact": "bad", "description": "Upstream server error"},
    503: {"name": "Service Unavailable", "seo_impact": "neutral", "description": "Temporary maintenance"},
}

@dataclass
class Redirect:
    source: str
    target: str
    status: int = 301
    type: str = "permanent"  # permanent, temporary, meta, javascript

@dataclass
class RedirectChain:
    url: str
    chain: list[dict] = field(default_factory=list)  # [{"url": "...", "status": 301, "location": "..."}]
    final_url: str = None
    final_status: int = None
    hops: int = 0

class StatusCodeAnalyzer:
    """Analyze HTTP status codes for SEO impact."""

    @staticmethod
    def analyze(status: int) -> dict:
        """Analyze status code for SEO."""
        info = SEO_STATUS_CODES.get(status, {"name": "Unknown", "seo_impact": "neutral", "description": ""})
        category = StatusCodeAnalyzer._get_category(status)
        return {
            "status": status,
            "name": info["name"],
            "category": category.value,
            "seo_impact": info["seo_impact"],
            "description": info["description"],
            "indexable": status == 200,
            "redirect": 300 <= status < 400,
        }

    @staticmethod
    def _get_category(status: int) -> StatusCategory:
        if 100 <= status < 200:
            return StatusCategory.INFORMATIONAL
        elif 200 <= status < 300:
            return StatusCategory.SUCCESS
        elif 300 <= status < 400:
            return StatusCategory.REDIRECTION
        elif 400 <= status < 500:
            return StatusCategory.CLIENT_ERROR
        else:
            return StatusCategory.SERVER_ERROR

    @staticmethod
    def check_redirect_status(status: int) -> dict:
        """Check if redirect status is SEO-friendly."""
        if status == 301:
            return {"status": "good", "message": "301 permanent redirect — best for SEO"}
        elif status == 308:
            return {"status": "good", "message": "308 permanent redirect — preserves method"}
        elif status in [302, 307]:
            return {"status": "warning", "message": "Temporary redirect — may not pass link equity"}
        elif status == 303:
            return {"status": "neutral", "message": "303 See Other — for POST redirects"}
        elif status == 300:
            return {"status": "warning", "message": "300 Multiple Choices — avoid for SEO"}
        else:
            return {"status": "info", "message": "Not a redirect status"}

class RedirectValidator:
    """Validate redirect configurations."""

    @staticmethod
    def validate_chain(chain: RedirectChain) -> list[dict]:
        """Validate redirect chain for issues."""
        issues = []

        # Check chain length
        if chain.hops > 3:
            issues.append({
                "severity": "warning",
                "issue": "Long redirect chain ({} hops)".format(chain.hops),
                "recommendation": "Redirect directly to final destination"
            })
        elif chain.hops > 1:
            issues.append({
                "severity": "info",
                "issue": "Redirect chain ({} hops)".format(chain.hops),
                "recommendation": "Consider direct redirect"
            })

        # Check for redirect loops
        urls = [h["url"] for h in chain.chain]
        if len(urls) != len(set(urls)):
            issues.append({
                "severity": "critical",
                "issue": "Redirect loop detected",
                "recommendation": "Fix redirect loop"
            })

        # Check redirect types
        for hop in chain.chain:
            status = hop.get("status", 0)
            if status in [302, 307]:
                issues.append({
                    "severity": "warning",
                    "issue": "Temporary redirect in chain",
                    "url": hop["url"],
                    "recommendation": "Use 301 for permanent redirects"
                })

        # Check final status
        if chain.final_status and chain.final_status != 200:
            issues.append({
                "severity": "warning",
                "issue": "Redirect leads to non-200 status ({})".format(chain.final_status),
                "recommendation": "Ensure final destination returns 200"
            })

        return issues

    @staticmethod
    def validate_redirect_map(redirects: list[Redirect]) -> list[dict]:
        """Validate a redirect map for issues."""
        issues = []
        sources = {}

        for redirect in redirects:
            # Check for duplicate sources
            if redirect.source in sources:
                issues.append({
                    "severity": "warning",
                    "issue": "Duplicate redirect source: " + redirect.source,
                    "recommendation": "Remove duplicate"
                })
            sources[redirect.source] = redirect

            # Check redirect status
            check = StatusCodeAnalyzer.check_redirect_status(redirect.status)
            if check["status"] == "warning":
                issues.append({
                    "severity": "warning",
                    "issue": check["message"],
                    "source": redirect.source,
                    "target": redirect.target
                })

            # Check for self-redirect
            if redirect.source == redirect.target:
                issues.append({
                    "severity": "critical",
                    "issue": "Self-redirect: " + redirect.source,
                    "recommendation": "Remove self-redirect"
                })

        # Check for chains (A→B, B→C)
        for redirect in redirects:
            if redirect.target in sources:
                issues.append({
                    "severity": "info",
                    "issue": "Redirect chain: {} → {} → {}".format(
                        redirect.source, redirect.target, sources[redirect.target].target
                    ),
                    "recommendation": "Redirect directly to final destination"
                })

        return issues

class RedirectChainBuilder:
    """Build and analyze redirect chains."""

    @staticmethod
    def build_chain(url: str, redirects: list[Redirect], max_hops: int = 10) -> RedirectChain:
        """Build redirect chain from URL."""
        chain = RedirectChain(url=url)
        current = url
        visited = set()

        for _ in range(max_hops):
            if current in visited:
                chain.chain.append({"url": current, "status": 0, "location": "LOOP"})
                break
            visited.add(current)

            redirect = None
            for r in redirects:
                if r.source == current:
                    redirect = r
                    break

            if not redirect:
                chain.final_url = current
                chain.final_status = 200
                break

            chain.chain.append({
                "url": current,
                "status": redirect.status,
                "location": redirect.target
            })
            current = redirect.target
        else:
            chain.final_url = current
            chain.final_status = 200

        chain.hops = len(chain.chain)
        return chain

class MetaRedirect:
    """Meta refresh redirect tools."""

    @staticmethod
    def extract(html: str) -> dict | None:
        """Extract meta refresh redirect."""
        import re
        match = re.search(
            r'<meta[^>]+http-equiv=["\']refresh["\'][^>]+content=["\']([^"\']*)["\']',
            html, re.IGNORECASE
        )
        if not match:
            return None

        content = match.group(1)
        parts = content.split(";")
        delay = 0
        url = None
        for part in parts:
            part = part.strip()
            if part.startswith("url="):
                url = part[4:].strip().strip('"').strip("'")
            elif part.isdigit():
                delay = int(part)

        return {"delay": delay, "url": url, "raw": content}

    @staticmethod
    def check(html: str) -> list[dict]:
        """Check for meta refresh issues."""
        issues = []
        redirect = MetaRedirect.extract(html)
        if redirect:
            if redirect["delay"] == 0:
                issues.append({
                    "severity": "warning",
                    "issue": "Instant meta refresh redirect",
                    "recommendation": "Use 301/302 HTTP redirect instead"
                })
            if redirect["url"]:
                issues.append({
                    "severity": "info",
                    "issue": "Meta refresh to: " + redirect["url"],
                    "recommendation": "Consider HTTP redirect for better SEO"
                })
        return issues

class RedirectStrategy:
    """Recommend redirect strategy."""

    @staticmethod
    def recommend(source: str, target: str, permanent: bool = True) -> dict:
        """Recommend redirect approach."""
        status = 301 if permanent else 302
        recommendations = []

        parsed_source = urlparse(source)
        if parsed_source.query:
            recommendations.append({
                "issue": "query_params",
                "action": "Consider preserving query params or canonical to clean URL",
                "priority": "medium"
            })

        parsed_target = urlparse(target)
        if parsed_target.scheme != "https":
            recommendations.append({
                "issue": "http_target",
                "action": "Redirect to HTTPS version",
                "priority": "high"
            })

        if not permanent:
            recommendations.append({
                "issue": "temporary_redirect",
                "action": "Use 301 for permanent moves to pass link equity",
                "priority": "medium"
            })

        return {
            "source": source,
            "target": target,
            "recommended_status": status,
            "type": "permanent" if permanent else "temporary",
            "recommendations": recommendations
        }
