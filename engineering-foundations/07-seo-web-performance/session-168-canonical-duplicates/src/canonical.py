"""Canonical URL management and duplicate content detection."""
import re
from urllib.parse import urlparse, urlunparse, parse_qs, urlencode, urljoin
from dataclasses import dataclass, field

@dataclass
class CanonicalIssue:
    type: str  # missing, conflicting, cross_domain, redirect_chain, parameter_dup
    severity: str  # critical, warning, info
    url: str
    canonical: str = None
    description: str = ""

@dataclass
class PageCanonical:
    url: str
    canonical: str = None
    has_canonical_tag: bool = False
    canonical_in_head: bool = False
    canonical_in_body: bool = False
    hreflang_tags: list[dict] = field(default_factory=list)

class CanonicalExtractor:
    """Extract canonical URLs from HTML."""

    @staticmethod
    def extract(html: str) -> str | None:
        """Extract canonical URL from HTML."""
        # Method 1: <link rel="canonical" href="...">
        patterns = [
            r'<link[^>]+rel=["\']canonical["\'][^>]+href=["\']([^"\']*)["\']',
            r'<link[^>]+href=["\']([^"\']*)["\'][^>]+rel=["\']canonical["\']',
            r'<link[^>]+rel=["\']\s*canonical\s*["\'][^>]*>',
        ]
        for pattern in patterns:
            match = re.search(pattern, html, re.IGNORECASE)
            if match:
                return match.group(1).strip()

        # Method 2: HTTP header (checked separately)
        return None

    @staticmethod
    def extract_all(html: str) -> list[str]:
        """Extract all canonical tags (should be only one)."""
        canonicals = []
        for match in re.finditer(
            r'<link[^>]+rel=["\']canonical["\'][^>]+href=["\']([^"\']*)["\']',
            html, re.IGNORECASE
        ):
            canonicals.append(match.group(1).strip())
        for match in re.finditer(
            r'<link[^>]+href=["\']([^"\']*)["\'][^>]+rel=["\']canonical["\']',
            html, re.IGNORECASE
        ):
            canonicals.append(match.group(1).strip())
        return canonicals

    @staticmethod
    def extract_hreflang(html: str) -> list[dict]:
        """Extract hreflang alternate links."""
        alternates = []
        for match in re.finditer(
            r'<link[^>]+rel=["\']alternate["\'][^>]+hreflang=["\']([^"\']*)["\'][^>]+href=["\']([^"\']*)["\']',
            html, re.IGNORECASE
        ):
            alternates.append({"hreflang": match.group(1), "href": match.group(2)})
        for match in re.finditer(
            r'<link[^>]+hreflang=["\']([^"\']*)["\'][^>]+href=["\']([^"\']*)["\'][^>]+rel=["\']alternate["\']',
            html, re.IGNORECASE
        ):
            alternates.append({"hreflang": match.group(1), "href": match.group(2)})
        return alternates

class CanonicalValidator:
    """Validate canonical implementation."""

    @staticmethod
    def normalize_url(url: str) -> str:
        """Normalize URL for comparison."""
        parsed = urlparse(url)
        # Remove default ports
        netloc = parsed.netloc.lower()
        if netloc.endswith(":80") and parsed.scheme == "http":
            netloc = netloc[:-3]
        elif netloc.endswith(":443") and parsed.scheme == "https":
            netloc = netloc[:-4]
        # Remove trailing slash for root
        path = parsed.path
        if path == "/":
            path = ""
        # Sort query params
        query = parsed.query
        if query:
            params = parse_qs(query)
            sorted_params = sorted(params.items())
            query = urlencode(sorted_params, doseq=True)
        return urlunparse((parsed.scheme.lower(), netloc, path, "", query, ""))

    @staticmethod
    def check(html: str, page_url: str, headers: dict = None) -> list[CanonicalIssue]:
        """Check canonical implementation for issues."""
        issues = []
        canonicals = CanonicalExtractor.extract_all(html)

        # Check for missing canonical
        if not canonicals:
            issues.append(CanonicalIssue(
                type="missing",
                severity="info",
                url=page_url,
                description="No canonical tag found"
            ))
            return issues

        # Check for multiple canonicals
        if len(canonicals) > 1:
            issues.append(CanonicalIssue(
                type="conflicting",
                severity="critical",
                url=page_url,
                description="Multiple canonical tags found"
            ))

        canonical = canonicals[0]
        canonical_url = urljoin(page_url, canonical)

        # Check if canonical is self-referencing
        normalized_page = CanonicalValidator.normalize_url(page_url)
        normalized_canonical = CanonicalValidator.normalize_url(canonical_url)

        if normalized_page != normalized_canonical:
            # Check if pointing to different domain
            page_domain = urlparse(page_url).netloc
            canonical_domain = urlparse(canonical_url).netloc
            if page_domain != canonical_domain:
                issues.append(CanonicalIssue(
                    type="cross_domain",
                    severity="warning",
                    url=page_url,
                    canonical=canonical_url,
                    description="Canonical points to different domain"
                ))
            else:
                issues.append(CanonicalIssue(
                    type="non_self",
                    severity="info",
                    url=page_url,
                    canonical=canonical_url,
                    description="Canonical points to different URL on same domain"
                ))

        # Check canonical in HTTP header
        if headers:
            header_canonical = headers.get("Link", "")
            if "canonical" in header_canonical.lower():
                # Extract canonical from Link header
                match = re.search(r'<([^>]+)>;\s*rel=["\']canonical["\']', header_canonical)
                if match:
                    header_url = match.group(1)
                    if CanonicalValidator.normalize_url(header_url) != normalized_canonical:
                        issues.append(CanonicalIssue(
                            type="conflicting",
                            severity="critical",
                            url=page_url,
                            canonical=header_url,
                            description="Canonical in header conflicts with HTML tag"
                        ))

        return issues

class DuplicateContentDetector:
    """Detect duplicate content patterns."""

    @staticmethod
    def detect_parameter_duplicates(urls: list[str]) -> list[dict]:
        """Find URLs that differ only by parameters."""
        groups = {}
        for url in urls:
            parsed = urlparse(url)
            # Base URL without query
            base = urlunparse((parsed.scheme, parsed.netloc, parsed.path, "", "", ""))
            if base not in groups:
                groups[base] = []
            groups[base].append(url)

        duplicates = []
        for base, url_list in groups.items():
            if len(url_list) > 1:
                # Check if they have different query params
                param_sets = set()
                for url in url_list:
                    parsed = urlparse(url)
                    params = parse_qs(parsed.query)
                    param_sets.add(tuple(sorted(params.keys())))
                if len(param_sets) > 1:
                    duplicates.append({
                        "type": "parameter_variation",
                        "base_url": base,
                        "urls": url_list,
                        "count": len(url_list),
                        "description": "Same path with different parameters"
                    })
        return duplicates

    @staticmethod
    def detect_trailing_slash_duplicates(urls: list[str]) -> list[dict]:
        """Find URLs with/without trailing slash."""
        groups = {}
        for url in urls:
            parsed = urlparse(url)
            normalized = urlunparse((parsed.scheme, parsed.netloc,
                                    parsed.path.rstrip("/") or "/", "", parsed.query, ""))
            if normalized not in groups:
                groups[normalized] = []
            groups[normalized].append(url)

        duplicates = []
        for normalized, url_list in groups.items():
            if len(url_list) > 1:
                duplicates.append({
                    "type": "trailing_slash",
                    "normalized": normalized,
                    "urls": url_list,
                    "count": len(url_list),
                    "description": "URLs with and without trailing slash"
                })
        return duplicates

    @staticmethod
    def detect_protocol_duplicates(urls: list[str]) -> list[dict]:
        """Find HTTP vs HTTPS duplicates."""
        groups = {}
        for url in urls:
            parsed = urlparse(url)
            normalized = urlunparse(("", parsed.netloc, parsed.path, "", parsed.query, ""))
            if normalized not in groups:
                groups[normalized] = []
            groups[normalized].append(url)

        duplicates = []
        for normalized, url_list in groups.items():
            protocols = set(urlparse(u).scheme for u in url_list)
            if "http" in protocols and "https" in protocols:
                duplicates.append({
                    "type": "protocol",
                    "urls": url_list,
                    "protocols": list(protocols),
                    "description": "HTTP and HTTPS versions of same URL"
                })
        return duplicates

    @staticmethod
    def detect_www_duplicates(urls: list[str]) -> list[dict]:
        """Find www vs non-www duplicates."""
        groups = {}
        for url in urls:
            parsed = urlparse(url)
            netloc = parsed.netloc.replace("www.", "")
            normalized = urlunparse((parsed.scheme, netloc, parsed.path, "", parsed.query, ""))
            if normalized not in groups:
                groups[normalized] = []
            groups[normalized].append(url)

        duplicates = []
        for normalized, url_list in groups.items():
            has_www = any("www." in urlparse(u).netloc for u in url_list)
            has_non_www = any("www." not in urlparse(u).netloc for u in url_list)
            if has_www and has_non_www:
                duplicates.append({
                    "type": "www",
                    "urls": url_list,
                    "description": "www and non-www versions"
                })
        return duplicates

class CanonicalStrategy:
    """Recommend canonical strategy for different scenarios."""

    @staticmethod
    def recommend(page_url: str, duplicate_urls: list[str] = None) -> dict:
        """Recommend canonical approach."""
        parsed = urlparse(page_url)

        recommendations = []

        if duplicate_urls:
            param_dups = DuplicateContentDetector.detect_parameter_duplicates(duplicate_urls)
            if param_dups:
                recommendations.append({
                    "issue": "parameter_duplicates",
                    "action": "Use canonical to consolidate or block parameters in robots.txt",
                    "priority": "high"
                })

        if parsed.scheme == "http":
            recommendations.append({
                "issue": "http_page",
                "action": "Redirect HTTP to HTTPS",
                "priority": "critical"
            })

        if parsed.netloc.startswith("www."):
            recommendations.append({
                "issue": "www_domain",
                "action": "Choose www or non-www and redirect consistently",
                "priority": "medium"
            })

        recommendations.extend([
            {
                "issue": "self_canonical",
                "action": "Add self-referencing canonical tag",
                "priority": "medium"
            },
            {
                "issue": "pagination",
                "action": "Use rel=next/prev or canonical to page 1 for paginated content",
                "priority": "low"
            },
        ])

        return {
            "page_url": page_url,
            "recommendations": recommendations,
            "primary_action": recommendations[0]["action"] if recommendations else "No issues found"
        }
