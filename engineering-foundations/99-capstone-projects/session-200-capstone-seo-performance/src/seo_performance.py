"""Capstone: SEO and performance audit for the clinic system.

Technical SEO audit, Core Web Vitals measurement, and before/after
performance comparison.
"""
import json
from dataclasses import dataclass, field
from enum import Enum


class MetricRating(Enum):
    GOOD = "good"
    NEEDS_IMPROVEMENT = "needs_improvement"
    POOR = "poor"


@dataclass
class CoreWebVital:
    """A Core Web Vital metric measurement."""
    name: str  # LCP, INP, CLS
    value: float
    unit: str  # ms, score
    rating: MetricRating
    threshold_good: float
    threshold_poor: float
    description: str = ""

    def to_dict(self) -> dict:
        return {
            "name": self.name, "value": self.value, "unit": self.unit,
            "rating": self.rating.value,
            "thresholds": {"good": self.threshold_good, "poor": self.threshold_poor},
            "description": self.description,
        }


@dataclass
class SEOCheck:
    """A technical SEO check item."""
    name: str
    category: str  # crawling, indexing, on-page, structured-data, mobile
    passed: bool
    severity: str  # critical, high, medium, low
    details: str = ""
    recommendation: str = ""

    def to_dict(self) -> dict:
        return {
            "name": self.name, "category": self.category,
            "passed": self.passed, "severity": self.severity,
            "details": self.details, "recommendation": self.recommendation,
        }


@dataclass
class PerformanceBudget:
    """Performance budget limits."""
    max_lcp: float = 2500  # ms
    max_inp: float = 200   # ms
    max_cls: float = 0.1   # score
    max_fcp: float = 1800  # ms
    max_ttfb: float = 600  # ms
    max_bundle_size: int = 500_000  # bytes
    max_image_size: int = 200_000  # bytes
    max_requests: int = 50

    def to_dict(self) -> dict:
        return {
            "lcp": self.max_lcp, "inp": self.max_inp, "cls": self.max_cls,
            "fcp": self.max_fcp, "ttfb": self.max_ttfb,
            "bundle_size": self.max_bundle_size,
            "image_size": self.max_image_size, "requests": self.max_requests,
        }


@dataclass
class PageMetrics:
    """Performance metrics for a page."""
    url: str
    lcp: float = 0
    inp: float = 0
    cls: float = 0
    fcp: float = 0
    ttfb: float = 0
    dom_content_loaded: float = 0
    load_complete: float = 0
    total_requests: int = 0
    total_bytes: int = 0
    js_bytes: int = 0
    css_bytes: int = 0
    image_bytes: int = 0
    font_bytes: int = 0

    def to_dict(self) -> dict:
        return {
            "url": self.url, "lcp": self.lcp, "inp": self.inp,
            "cls": self.cls, "fcp": self.fcp, "ttfb": self.ttfb,
            "dom_content_loaded": self.dom_content_loaded,
            "load_complete": self.load_complete,
            "total_requests": self.total_requests,
            "total_bytes": self.total_bytes,
            "js_bytes": self.js_bytes, "css_bytes": self.css_bytes,
            "image_bytes": self.image_bytes, "font_bytes": self.font_bytes,
        }


class SEOCrawler:
    """Simulate SEO crawling and indexing checks."""

    @staticmethod
    def check_robots_txt(content: str) -> list[SEOCheck]:
        """Check robots.txt configuration."""
        checks = []
        
        if "User-agent: *" not in content:
            checks.append(SEOCheck(
                name="robots.txt missing User-agent",
                category="crawling", passed=False, severity="high",
                recommendation="Add User-agent directive"
            ))
        else:
            checks.append(SEOCheck(
                name="robots.txt has User-agent",
                category="crawling", passed=True, severity="low"
            ))
        
        if "Disallow: /admin" in content or "Disallow: /api" in content:
            checks.append(SEOCheck(
                name="Admin/API paths disallowed",
                category="crawling", passed=True, severity="low"
            ))
        else:
            checks.append(SEOCheck(
                name="Admin/API paths not disallowed",
                category="crawling", passed=False, severity="medium",
                recommendation="Add Disallow rules for /admin and /api"
            ))
        
        if "Sitemap:" in content:
            checks.append(SEOCheck(
                name="Sitemap referenced in robots.txt",
                category="crawling", passed=True, severity="low"
            ))
        else:
            checks.append(SEOCheck(
                name="No sitemap in robots.txt",
                category="crawling", passed=False, severity="medium",
                recommendation="Add Sitemap: directive"
            ))
        
        return checks

    @staticmethod
    def check_meta_tags(html: str) -> list[SEOCheck]:
        """Check meta tags and on-page SEO."""
        checks = []
        
        # Title tag
        if "<title>" in html and "</title>" in html:
            checks.append(SEOCheck(
                name="Title tag present", category="on-page",
                passed=True, severity="low"
            ))
        else:
            checks.append(SEOCheck(
                name="Missing title tag", category="on-page",
                passed=False, severity="high",
                recommendation="Add unique title tag to every page"
            ))
        
        # Meta description
        if 'name="description"' in html or "name='description'" in html:
            checks.append(SEOCheck(
                name="Meta description present", category="on-page",
                passed=True, severity="low"
            ))
        else:
            checks.append(SEOCheck(
                name="Missing meta description", category="on-page",
                passed=False, severity="medium",
                recommendation="Add meta description (150-160 chars)"
            ))
        
        # Canonical
        if 'rel="canonical"' in html or "rel='canonical'" in html:
            checks.append(SEOCheck(
                name="Canonical tag present", category="on-page",
                passed=True, severity="low"
            ))
        else:
            checks.append(SEOCheck(
                name="Missing canonical tag", category="on-page",
                passed=False, severity="medium",
                recommendation="Add canonical tag to prevent duplicate content"
            ))
        
        # Viewport
        if 'name="viewport"' in html or "name='viewport'" in html:
            checks.append(SEOCheck(
                name="Viewport meta tag", category="mobile",
                passed=True, severity="low"
            ))
        else:
            checks.append(SEOCheck(
                name="Missing viewport", category="mobile",
                passed=False, severity="high",
                recommendation="Add viewport meta tag for mobile"
            ))
        
        # H1 tag
        if "<h1" in html.lower():
            checks.append(SEOCheck(
                name="H1 tag present", category="on-page",
                passed=True, severity="low"
            ))
        else:
            checks.append(SEOCheck(
                name="Missing H1 tag", category="on-page",
                passed=False, severity="medium",
                recommendation="Add exactly one H1 per page"
            ))
        
        # Structured data
        if 'application/ld+json' in html:
            checks.append(SEOCheck(
                name="Structured data present", category="structured-data",
                passed=True, severity="low"
            ))
        else:
            checks.append(SEOCheck(
                name="No structured data", category="structured-data",
                passed=False, severity="medium",
                recommendation="Add JSON-LD structured data"
            ))
        
        return checks

    @staticmethod
    def check_sitemap(xml_content: str) -> list[SEOCheck]:
        """Check XML sitemap."""
        checks = []
        
        if "<urlset" in xml_content or "<sitemapindex" in xml_content:
            checks.append(SEOCheck(
                name="Valid sitemap XML", category="indexing",
                passed=True, severity="low"
            ))
        else:
            checks.append(SEOCheck(
                name="Invalid sitemap XML", category="indexing",
                passed=False, severity="high",
                recommendation="Fix XML structure"
            ))
        
        url_count = xml_content.count("<url>")
        if url_count > 0:
            checks.append(SEOCheck(
                name=f"Sitemap has {url_count} URLs", category="indexing",
                passed=True, severity="low"
            ))
        else:
            checks.append(SEOCheck(
                name="Sitemap is empty", category="indexing",
                passed=False, severity="high",
                recommendation="Add URLs to sitemap"
            ))
        
        if "<lastmod>" in xml_content:
            checks.append(SEOCheck(
                name="Lastmod dates present", category="indexing",
                passed=True, severity="low"
            ))
        else:
            checks.append(SEOCheck(
                name="No lastmod dates", category="indexing",
                passed=False, severity="low",
                recommendation="Add lastmod for better crawling"
            ))
        
        return checks


class CoreWebVitalsAnalyzer:
    """Analyze Core Web Vitals metrics."""

    THRESHOLDS = {
        "LCP": {"good": 2500, "poor": 4000, "unit": "ms"},
        "INP": {"good": 200, "poor": 500, "unit": "ms"},
        "CLS": {"good": 0.1, "poor": 0.25, "unit": "score"},
        "FCP": {"good": 1800, "poor": 3000, "unit": "ms"},
        "TTFB": {"good": 600, "poor": 1800, "unit": "ms"},
    }

    @staticmethod
    def analyze_metric(name: str, value: float, description: str = "") -> CoreWebVital:
        thresholds = CoreWebVitalsAnalyzer.THRESHOLDS.get(name, {"good": 0, "poor": float("inf"), "unit": "ms"})
        
        if value <= thresholds["good"]:
            rating = MetricRating.GOOD
        elif value <= thresholds["poor"]:
            rating = MetricRating.NEEDS_IMPROVEMENT
        else:
            rating = MetricRating.POOR
        
        return CoreWebVital(
            name=name, value=value, unit=thresholds["unit"],
            rating=rating, threshold_good=thresholds["good"],
            threshold_poor=thresholds["poor"], description=description
        )

    @staticmethod
    def analyze_page(metrics: PageMetrics) -> list[CoreWebVital]:
        """Analyze all Core Web Vitals for a page."""
        return [
            CoreWebVitalsAnalyzer.analyze_metric("LCP", metrics.lcp, "Largest Contentful Paint"),
            CoreWebVitalsAnalyzer.analyze_metric("INP", metrics.inp, "Interaction to Next Paint"),
            CoreWebVitalsAnalyzer.analyze_metric("CLS", metrics.cls, "Cumulative Layout Shift"),
            CoreWebVitalsAnalyzer.analyze_metric("FCP", metrics.fcp, "First Contentful Paint"),
            CoreWebVitalsAnalyzer.analyze_metric("TTFB", metrics.ttfb, "Time to First Byte"),
        ]

    @staticmethod
    def get_recommendations(vitals: list[CoreWebVital]) -> list[str]:
        """Get optimization recommendations based on vitals."""
        recs = []
        
        for v in vitals:
            if v.rating == MetricRating.POOR:
                if v.name == "LCP":
                    recs.append("LCP is poor. Optimize hero image, use CDN, enable HTTP/2, preload critical resources.")
                elif v.name == "INP":
                    recs.append("INP is poor. Reduce JavaScript, break up long tasks, optimize event handlers.")
                elif v.name == "CLS":
                    recs.append("CLS is poor. Set explicit dimensions for images/ads, avoid injecting content above existing content.")
                elif v.name == "FCP":
                    recs.append("FCP is poor. Optimize server response time, inline critical CSS, reduce render-blocking resources.")
                elif v.name == "TTFB":
                    recs.append("TTFB is poor. Optimize server, use CDN, enable caching, reduce database queries.")
            elif v.rating == MetricRating.NEEDS_IMPROVEMENT:
                if v.name == "LCP":
                    recs.append("LCP needs improvement. Consider lazy loading non-critical images, optimize font loading.")
                elif v.name == "INP":
                    recs.append("INP needs improvement. Debounce event handlers, use web workers for heavy computation.")
                elif v.name == "CLS":
                    recs.append("CLS needs improvement. Reserve space for dynamic content, use aspect-ratio for images.")
        
        return recs


class PerformanceAuditor:
    """Audit page performance against budgets."""

    def __init__(self, budget: PerformanceBudget = None):
        self.budget = budget or PerformanceBudget()
        self.results: list[dict] = []

    def check_page(self, metrics: PageMetrics) -> dict:
        """Check page metrics against performance budget."""
        violations = []
        
        checks = [
            ("LCP", metrics.lcp, self.budget.max_lcp, "ms"),
            ("INP", metrics.inp, self.budget.max_inp, "ms"),
            ("CLS", metrics.cls, self.budget.max_cls, "score"),
            ("FCP", metrics.fcp, self.budget.max_fcp, "ms"),
            ("TTFB", metrics.ttfb, self.budget.max_ttfb, "ms"),
        ]
        
        for name, value, limit, unit in checks:
            if value > limit:
                violations.append({
                    "metric": name, "value": value, "unit": unit,
                    "limit": limit, "exceeded_by": value - limit,
                    "severity": "high" if value > limit * 1.5 else "medium",
                })
        
        # Check bundle sizes
        if metrics.js_bytes > self.budget.max_bundle_size:
            violations.append({
                "metric": "JS Bundle", "value": metrics.js_bytes,
                "unit": "bytes", "limit": self.budget.max_bundle_size,
                "exceeded_by": metrics.js_bytes - self.budget.max_bundle_size,
                "severity": "high",
            })
        
        if metrics.image_bytes > self.budget.max_image_size:
            violations.append({
                "metric": "Images", "value": metrics.image_bytes,
                "unit": "bytes", "limit": self.budget.max_image_size,
                "exceeded_by": metrics.image_bytes - self.budget.max_image_size,
                "severity": "medium",
            })
        
        if metrics.total_requests > self.budget.max_requests:
            violations.append({
                "metric": "Requests", "value": metrics.total_requests,
                "unit": "count", "limit": self.budget.max_requests,
                "exceeded_by": metrics.total_requests - self.budget.max_requests,
                "severity": "medium",
            })
        
        result = {
            "url": metrics.url,
            "passed": len(violations) == 0,
            "violations": violations,
            "metrics": metrics.to_dict(),
        }
        self.results.append(result)
        return result

    def get_summary(self) -> dict:
        """Get summary of all audited pages."""
        if not self.results:
            return {"total_pages": 0, "passed": 0, "failed": 0, "pass_rate": 0}
        
        passed = sum(1 for r in self.results if r["passed"])
        total = len(self.results)
        
        return {
            "total_pages": total,
            "passed": passed,
            "failed": total - passed,
            "pass_rate": round(passed / total * 100, 1),
            "total_violations": sum(len(r["violations"]) for r in self.results),
        }


class BeforeAfterComparison:
    """Compare performance before and after optimization."""

    @staticmethod
    def compare(before: PageMetrics, after: PageMetrics) -> dict:
        """Compare two sets of metrics."""
        improvements = {}
        
        metrics_to_compare = [
            ("lcp", "LCP", "lower is better", "ms"),
            ("inp", "INP", "lower is better", "ms"),
            ("cls", "CLS", "lower is better", "score"),
            ("fcp", "FCP", "lower is better", "ms"),
            ("ttfb", "TTFB", "lower is better", "ms"),
            ("total_requests", "Requests", "lower is better", "count"),
            ("total_bytes", "Total Size", "lower is better", "bytes"),
            ("js_bytes", "JS Size", "lower is better", "bytes"),
            ("css_bytes", "CSS Size", "lower is better", "bytes"),
            ("image_bytes", "Image Size", "lower is better", "bytes"),
        ]
        
        for attr, name, direction, unit in metrics_to_compare:
            before_val = getattr(before, attr)
            after_val = getattr(after, attr)
            
            if before_val > 0:
                change_pct = round((after_val - before_val) / before_val * 100, 1)
            else:
                change_pct = 0
            
            improvements[name] = {
                "before": before_val, "after": after_val,
                "change_percent": change_pct,
                "unit": unit,
                "improved": after_val < before_val if direction == "lower is better" else after_val > before_val,
            }
        
        return {
            "url": before.url,
            "before": before.to_dict(),
            "after": after.to_dict(),
            "improvements": improvements,
            "overall_improvement": BeforeAfterComparison._calc_overall(improvements),
        }

    @staticmethod
    def _calc_overall(improvements: dict) -> str:
        """Calculate overall improvement rating."""
        improved_count = sum(1 for v in improvements.values() if v["improved"])
        total = len(improvements)
        
        if improved_count >= total * 0.8:
            return "excellent"
        elif improved_count >= total * 0.6:
            return "good"
        elif improved_count >= total * 0.4:
            return "moderate"
        else:
            return "poor"


class SEOPerformanceAuditor:
    """Complete SEO and performance auditor."""

    def __init__(self):
        self.seo_checks: list[SEOCheck] = []
        self.vitals: list[CoreWebVital] = []
        self.performance_results: list[dict] = []
        self.budget = PerformanceBudget()

    def audit_seo(self, robots_txt: str, html: str, sitemap: str = "") -> dict:
        """Run SEO audit."""
        self.seo_checks = []
        self.seo_checks.extend(SEOCrawler.check_robots_txt(robots_txt))
        self.seo_checks.extend(SEOCrawler.check_meta_tags(html))
        if sitemap:
            self.seo_checks.extend(SEOCrawler.check_sitemap(sitemap))
        
        passed = sum(1 for c in self.seo_checks if c.passed)
        total = len(self.seo_checks)
        
        return {
            "total_checks": total,
            "passed": passed,
            "failed": total - passed,
            "pass_rate": round(passed / total * 100, 1) if total else 0,
            "checks": [c.to_dict() for c in self.seo_checks],
        }

    def audit_performance(self, metrics: PageMetrics) -> dict:
        """Run performance audit."""
        auditor = PerformanceAuditor(self.budget)
        result = auditor.check_page(metrics)
        self.performance_results.append(result)
        return result

    def analyze_vitals(self, metrics: PageMetrics) -> list[CoreWebVital]:
        """Analyze Core Web Vitals."""
        self.vitals = CoreWebVitalsAnalyzer.analyze_page(metrics)
        return self.vitals

    def generate_report(self) -> dict:
        """Generate complete SEO + Performance report."""
        seo_failed = [c for c in self.seo_checks if not c.passed]
        perf_failed = [r for r in self.performance_results if not r["passed"]]
        
        return {
            "seo": {
                "total": len(self.seo_checks),
                "passed": len(self.seo_checks) - len(seo_failed),
                "failed": len(seo_failed),
                "critical_issues": [c.name for c in seo_failed if c.severity == "critical"],
                "high_issues": [c.name for c in seo_failed if c.severity == "high"],
            },
            "performance": {
                "pages_audited": len(self.performance_results),
                "pages_passed": sum(1 for r in self.performance_results if r["passed"]),
                "total_violations": sum(len(r["violations"]) for r in self.performance_results),
            },
            "core_web_vitals": [v.to_dict() for v in self.vitals],
            "recommendations": CoreWebVitalsAnalyzer.get_recommendations(self.vitals),
            "overall_grade": self._calculate_grade(),
        }

    def _calculate_grade(self) -> str:
        """Calculate overall grade."""
        seo_score = 0
        if self.seo_checks:
            passed = sum(1 for c in self.seo_checks if c.passed)
            seo_score = passed / len(self.seo_checks) * 100
        
        perf_score = 0
        if self.performance_results:
            passed = sum(1 for r in self.performance_results if r["passed"])
            perf_score = passed / len(self.performance_results) * 100
        
        # Weight SEO 40%, Performance 60%
        overall = seo_score * 0.4 + perf_score * 0.6
        
        if overall >= 90: return "A"
        if overall >= 80: return "B"
        if overall >= 70: return "C"
        if overall >= 60: return "D"
        return "F"
