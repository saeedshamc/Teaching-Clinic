"""Pagination and faceted navigation SEO tools."""
import re
from urllib.parse import urlparse, parse_qs, urlencode, urlunparse
from dataclasses import dataclass, field

@dataclass
class PaginationInfo:
    current_page: int
    total_pages: int
    page_size: int
    total_items: int
    base_url: str
    param_name: str = "page"
    has_next: bool = False
    has_prev: bool = False
    next_url: str = None
    prev_url: str = None

@dataclass
class FacetInfo:
    name: str
    values: list[str]
    selected: list[str] = field(default_factory=list)
    is_indexable: bool = True

class PaginationParser:
    """Parse and generate paginated URLs."""

    @staticmethod
    def parse_page_number(url: str, param_name: str = "page") -> int:
        """Extract page number from URL."""
        parsed = urlparse(url)
        params = parse_qs(parsed.query)
        page = params.get(param_name, ["1"])[0]
        try:
            return max(1, int(page))
        except (ValueError, TypeError):
            return 1

    @staticmethod
    def build_page_url(base_url: str, page: int, param_name: str = "page",
                       extra_params: dict = None) -> str:
        """Build paginated URL."""
        parsed = urlparse(base_url)
        params = parse_qs(parsed.query)

        # Remove existing page param
        params.pop(param_name, None)

        # Add new page param (omit for page 1)
        if page > 1:
            params[param_name] = [str(page)]

        # Add extra params
        if extra_params:
            for k, v in extra_params.items():
                if isinstance(v, list):
                    params[k] = v
                else:
                    params[k] = [str(v)]

        query = urlencode(params, doseq=True)
        return urlunparse((parsed.scheme, parsed.netloc, parsed.path, "", query, ""))

    @staticmethod
    def get_pagination_info(url: str, total_items: int, page_size: int,
                            param_name: str = "page") -> PaginationInfo:
        """Get pagination metadata."""
        current = PaginationParser.parse_page_number(url, param_name)
        total_pages = max(1, (total_items + page_size - 1) // page_size)
        current = min(current, total_pages)

        base_url = PaginationParser._strip_page_param(url, param_name)

        return PaginationInfo(
            current_page=current,
            total_pages=total_pages,
            page_size=page_size,
            total_items=total_items,
            base_url=base_url,
            param_name=param_name,
            has_next=current < total_pages,
            has_prev=current > 1,
            next_url=PaginationParser.build_page_url(base_url, current + 1, param_name) if current < total_pages else None,
            prev_url=PaginationParser.build_page_url(base_url, current - 1, param_name) if current > 1 else None,
        )

    @staticmethod
    def _strip_page_param(url: str, param_name: str) -> str:
        """Remove page param from URL."""
        parsed = urlparse(url)
        params = parse_qs(parsed.query)
        params.pop(param_name, None)
        query = urlencode(params, doseq=True)
        return urlunparse((parsed.scheme, parsed.netloc, parsed.path, "", query, ""))

class PaginationSEO:
    """SEO recommendations for paginated content."""

    @staticmethod
    def get_recommendations(pagination: PaginationInfo, strategy: str = "self_canonical") -> dict:
        """Get SEO recommendations for pagination."""
        strategies = {
            "self_canonical": {
                "description": "Each page has self-referencing canonical",
                "canonical": "self",
                "rel_next_prev": True,
                "pros": ["Clear page identity", "Standard approach"],
                "cons": ["May dilute link equity across pages"],
            },
            "page1_canonical": {
                "description": "All pages canonical to page 1",
                "canonical": "page1",
                "rel_next_prev": False,
                "pros": ["Consolidates link equity", "Simple"],
                "cons": ["May cause indexing issues", "Google may ignore"],
            },
            "noindex_paginated": {
                "description": "Page 2+ have noindex",
                "canonical": "self",
                "rel_next_prev": True,
                "pros": ["Only page 1 indexed", "Clean index"],
                "cons": ["Deep pages not discoverable via search"],
            },
            "load_more": {
                "description": "Infinite scroll / load more button",
                "canonical": "self",
                "rel_next_prev": False,
                "pros": ["Better UX", "No pagination URLs"],
                "cons": ["Content may not be indexed", "Requires JS"],
            },
        }

        rec = strategies.get(strategy, strategies["self_canonical"])
        rec["current_page"] = pagination.current_page
        rec["total_pages"] = pagination.total_pages
        rec["has_next"] = pagination.has_next
        rec["has_prev"] = pagination.has_prev
        return rec

    @staticmethod
    def generate_rel_links(pagination: PaginationInfo) -> str:
        """Generate rel=next/prev link tags."""
        links = []
        if pagination.has_prev and pagination.prev_url:
            links.append('<link rel="prev" href="{}">'.format(pagination.prev_url))
        if pagination.has_next and pagination.next_url:
            links.append('<link rel="next" href="{}">'.format(pagination.next_url))
        return "\n".join(links)

class FacetedNavAnalyzer:
    """Analyze faceted navigation for SEO issues."""

    # Facets that typically create duplicate/thin content
    HIGH_RISK_FACETS = ["sort", "filter", "price", "color", "size", "brand"]
    LOW_RISK_FACETS = ["category", "type"]

    @staticmethod
    def analyze_facets(facets: list[FacetInfo]) -> dict:
        """Analyze facet configuration."""
        total_combinations = 1
        indexable_count = 0
        issues = []

        for facet in facets:
            # Calculate combinations
            if facet.values:
                total_combinations *= len(facet.values)
            if facet.is_indexable:
                indexable_count += 1

            # Check for high-risk facets
            if facet.name.lower() in FacetedNavAnalyzer.HIGH_RISK_FACETS:
                if facet.is_indexable:
                    issues.append({
                        "facet": facet.name,
                        "severity": "warning",
                        "issue": "High-risk facet marked as indexable",
                        "recommendation": "Consider noindex for filtered/sorted views"
                    })

        # Check for crawl explosion
        if total_combinations > 1000:
            issues.append({
                "severity": "critical",
                "issue": "Facet combination explosion ({} combinations)".format(total_combinations),
                "recommendation": "Limit indexable facets or use canonical"
            })
        elif total_combinations > 100:
            issues.append({
                "severity": "warning",
                "issue": "Many facet combinations ({})".format(total_combinations),
                "recommendation": "Review which facets should be indexable"
            })

        return {
            "total_facets": len(facets),
            "total_combinations": total_combinations,
            "indexable_facets": indexable_count,
            "issues": issues,
            "recommendation": "noindex_filtered" if issues else "ok"
        }

    @staticmethod
    def should_index_facet(facet_name: str, facet_value: str,
                           search_volume: int = 0) -> bool:
        """Determine if a facet should be indexable."""
        # Don't index sort/filter parameters
        if facet_name.lower() in ["sort", "order", "filter"]:
            return False
        # Don't index price ranges (usually)
        if facet_name.lower() in ["price", "cost"]:
            return False
        # Index category-like facets with search volume
        if facet_name.lower() in ["category", "type", "brand"] and search_volume > 100:
            return True
        return False

class PaginationValidator:
    """Validate pagination implementation."""

    @staticmethod
    def validate(html: str, page_url: str) -> list[dict]:
        """Validate pagination in HTML."""
        issues = []

        has_next = 'rel="next"' in html or "rel='next'" in html
        has_prev = 'rel="prev"' in html or "rel='prev'" in html

        if not has_next and not has_prev:
            has_pagination = bool(re.search(r'class=["\'][^"\']*pag', html, re.IGNORECASE))
            if has_pagination:
                issues.append({
                    "severity": "info",
                    "issue": "Pagination detected but no rel=next/prev",
                    "recommendation": "Add rel=next/prev link tags"
                })

        canonical_match = re.search(r'rel=["\']canonical["\'][^>]+href=["\']([^"\']*)["\']', html)
        if canonical_match:
            canonical = canonical_match.group(1)
            if "page=" in canonical or "p=" in canonical:
                issues.append({
                    "severity": "info",
                    "issue": "Canonical includes page parameter",
                    "recommendation": "Consider self-referencing canonical for paginated pages"
                })

        robots_match = re.search(r'name=["\']robots["\'][^>]+content=["\']([^"\']*)["\']', html)
        if robots_match and "noindex" in robots_match.group(1).lower():
            parsed = urlparse(page_url)
            params = parse_qs(parsed.query)
            page = params.get("page", ["1"])[0]
            if page != "1":
                issues.append({
                    "severity": "info",
                    "issue": "Paginated page has noindex",
                    "recommendation": "Ensure this is intentional"
                })

        return issues
