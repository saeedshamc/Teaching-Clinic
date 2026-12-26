"""LCP (Largest Contentful Paint) optimization tools.

Identifies LCP element candidates and generates optimization recommendations.
"""
import re
from dataclasses import dataclass, field
from urllib.parse import urlparse


@dataclass
class LCPElement:
    """Represents the Largest Contentful Paint element."""
    element_type: str  # img, video, div with background-image, text
    url: str = None
    selector: str = None
    size: int = None  # rendered size in pixels
    load_time: float = None  # ms
    render_time: float = None  # ms
    is_above_fold: bool = True

    @property
    def total_time(self) -> float:
        return (self.load_time or 0) + (self.render_time or 0)

    def to_dict(self) -> dict:
        return {
            "element_type": self.element_type,
            "url": self.url,
            "selector": self.selector,
            "size": self.size,
            "load_time": self.load_time,
            "render_time": self.render_time,
            "total_time": self.total_time,
            "is_above_fold": self.is_above_fold,
        }


@dataclass
class ResourceInfo:
    """Information about a page resource."""
    url: str
    type: str  # image, script, stylesheet, font, xhr
    size: int = None  # bytes
    load_time: float = None
    is_render_blocking: bool = False
    is_preloaded: bool = False
    is_lazy_loaded: bool = False
    has_dimensions: bool = True


class LCPOptimizer:
    """Analyze and optimize LCP."""

    @staticmethod
    def identify_lcp_element(html: str) -> LCPElement | None:
        """Identify potential LCP element from HTML."""
        # Look for largest image
        img_pattern = r'<img[^>]+src=["\']([^"\']+)["\'][^>]*>'
        imgs = re.findall(img_pattern, html, re.IGNORECASE)

        # Look for background images
        bg_pattern = r'style=["\'][^"\']*background-image:\s*url\(["\']?([^"\')]+)["\']?\)["\']'
        bgs = re.findall(bg_pattern, html, re.IGNORECASE)

        # Look for video poster
        video_pattern = r'<video[^>]+poster=["\']([^"\']+)["\'][^>]*>'
        videos = re.findall(video_pattern, html, re.IGNORECASE)

        candidates = []
        for url in imgs:
            candidates.append(LCPElement(element_type="img", url=url))
        for url in bgs:
            candidates.append(LCPElement(element_type="div_background", url=url))
        for url in videos:
            candidates.append(LCPElement(element_type="video_poster", url=url))

        # Return first candidate (in real scenario, would need rendering to determine actual LCP)
        return candidates[0] if candidates else None

    @staticmethod
    def analyze_resources(html: str) -> list[ResourceInfo]:
        """Extract resource information from HTML."""
        resources = []

        # Images
        img_pattern = r'<img[^>]+src=["\']([^"\']+)["\'][^>]*>'
        for match in re.findall(img_pattern, html, re.IGNORECASE):
            resources.append(ResourceInfo(url=match, type="image"))

        # Scripts
        script_pattern = r'<script[^>]+src=["\']([^"\']+)["\'][^>]*>'
        for match in re.findall(script_pattern, html, re.IGNORECASE):
            resources.append(ResourceInfo(url=match, type="script"))

        # Stylesheets
        css_pattern = r'<link[^>]+rel=["\']stylesheet["\'][^>]+href=["\']([^"\']+)["\'][^>]*>'
        for match in re.findall(css_pattern, html, re.IGNORECASE):
            resources.append(ResourceInfo(url=match, type="stylesheet"))

        # Fonts
        font_pattern = r'font-family:\s*["\']?([^"\';]+)["\']?'
        # Preload links
        preload_pattern = r'<link[^>]+rel=["\']preload["\'][^>]+href=["\']([^"\']+)["\'][^>]*>'
        for match in re.findall(preload_pattern, html, re.IGNORECASE):
            resources.append(ResourceInfo(url=match, type="preload", is_preloaded=True))

        return resources

    @staticmethod
    def check_lcp_image_optimization(lcp_element: LCPElement) -> list[dict]:
        """Check if LCP image is optimized."""
        issues = []
        if lcp_element.element_type in ["img", "video_poster", "div_background"]:
            url = lcp_element.url or ""
            # Check format
            if not any(url.lower().endswith(ext) for ext in [".webp", ".avif"]):
                issues.append({
                    "severity": "warning",
                    "issue": "LCP image not in modern format (WebP/AVIF)",
                    "recommendation": "Convert to WebP or AVIF for better compression"
                })
            # Check if lazy loaded (shouldn't be for LCP)
            if lcp_element.is_above_fold:
                issues.append({
                    "severity": "info",
                    "issue": "LCP image is above fold — ensure it's not lazy loaded",
                    "recommendation": "Remove loading='lazy' from LCP image"
                })
        return issues

    @staticmethod
    def generate_lcp_recommendations(lcp_value: float, ttfb: float = None,
                                     lcp_element: LCPElement = None) -> list[dict]:
        """Generate LCP optimization recommendations."""
        recs = []

        if lcp_value > 2500:
            recs.append({
                "priority": "high",
                "category": "image",
                "recommendation": "Preload the LCP image",
                "code": '<link rel="preload" as="image" href="/lcp-image.webp" fetchpriority="high">'
            })
            recs.append({
                "priority": "high",
                "category": "image",
                "recommendation": "Use modern image formats (WebP/AVIF)",
                "code": "Convert images to WebP with fallback"
            })
            recs.append({
                "priority": "high",
                "category": "server",
                "recommendation": "Reduce TTFB with CDN and caching",
                "code": "Enable CDN, server-side caching, edge caching"
            })

        if ttfb and ttfb > 800:
            recs.append({
                "priority": "high",
                "category": "server",
                "recommendation": "Optimize server response time",
                "code": "Use CDN, enable caching, optimize database queries"
            })

        if lcp_element and lcp_element.element_type == "div_background":
            recs.append({
                "priority": "medium",
                "category": "image",
                "recommendation": "Convert CSS background to <img> for better LCP",
                "code": "Use <img> with object-fit instead of background-image"
            })

        recs.append({
            "priority": "medium",
            "category": "render",
            "recommendation": "Remove render-blocking resources",
            "code": "Defer non-critical CSS/JS, inline critical CSS"
        })
        recs.append({
            "priority": "low",
            "category": "image",
            "recommendation": "Set explicit dimensions on images",
            "code": "Add width/height attributes to prevent CLS"
        })

        return recs


class LCPAnalyzer:
    """Analyze LCP performance and generate report."""

    @staticmethod
    def analyze(html: str, lcp_value: float, ttfb: float = None) -> dict:
        """Full LCP analysis."""
        lcp_element = LCPOptimizer.identify_lcp_element(html)
        resources = LCPOptimizer.analyze_resources(html)
        issues = []

        if lcp_element:
            issues.extend(LCPOptimizer.check_lcp_image_optimization(lcp_element))

        recs = LCPOptimizer.generate_lcp_recommendations(
            lcp_value, ttfb, lcp_element
        )

        return {
            "lcp_value": lcp_value,
            "lcp_rating": "good" if lcp_value <= 2500 else ("needs_improvement" if lcp_value <= 4000 else "poor"),
            "lcp_element": lcp_element.to_dict() if lcp_element else None,
            "resources_count": len(resources),
            "resources_by_type": {},
            "issues": issues,
            "recommendations": recs,
        }


class ImageOptimizer:
    """Image optimization utilities."""

    @staticmethod
    def should_lazy_load(img_url: str, position: int, viewport_height: int = 800) -> bool:
        """Determine if image should be lazy loaded."""
        # Don't lazy load first few images (likely LCP)
        if position < 3:
            return False
        return True

    @staticmethod
    def get_srcset_sizes(viewport_width: int) -> list[int]:
        """Generate srcset sizes for responsive images."""
        sizes = [320, 640, 960, 1280, 1600, 1920]
        return [s for s in sizes if s <= viewport_width * 2]

    @staticmethod
    def estimate_savings(original_size: int, format: str) -> dict:
        """Estimate size savings from format conversion."""
        savings = {
            "original": original_size,
            "webp": int(original_size * 0.75),  # ~25% smaller
            "avif": int(original_size * 0.60),  # ~40% smaller
            "jpeg": int(original_size * 0.85),  # ~15% smaller
        }
        return {
            "format": format,
            "estimated_size": savings.get(format, original_size),
            "savings_bytes": original_size - savings.get(format, original_size),
            "savings_pct": round((1 - savings.get(format, original_size) / original_size) * 100, 1)
        }
