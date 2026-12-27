"""Lighthouse and WebPageTest audit analysis tools."""
import json
from dataclasses import dataclass, field


@dataclass
class LighthouseAudit:
    """A single Lighthouse audit result."""
    id: str
    title: str
    description: str
    score: float = None  # 0-1
    score_display_mode: str = None
    numeric_value: float = None
    numeric_unit: str = None
    display_value: str = None

    @property
    def rating(self) -> str:
        if self.score is None:
            return "unknown"
        if self.score >= 0.9:
            return "good"
        elif self.score >= 0.5:
            return "needs_improvement"
        else:
            return "poor"

    def to_dict(self) -> dict:
        return {
            "id": self.id,
            "title": self.title,
            "score": self.score,
            "rating": self.rating,
            "numeric_value": self.numeric_value,
            "numeric_unit": self.numeric_unit,
            "display_value": self.display_value,
        }


@dataclass
class LighthouseReport:
    """Complete Lighthouse report."""
    url: str
    fetch_time: str
    lighthouse_version: str
    categories: dict = field(default_factory=dict)
    audits: dict = field(default_factory=dict)

    @property
    def performance_score(self) -> float:
        return self.categories.get("performance", {}).get("score", 0)

    @property
    def accessibility_score(self) -> float:
        return self.categories.get("accessibility", {}).get("score", 0)

    @property
    def best_practices_score(self) -> float:
        return self.categories.get("best-practices", {}).get("score", 0)

    @property
    def seo_score(self) -> float:
        return self.categories.get("seo", {}).get("score", 0)

    def get_audit(self, audit_id: str) -> LighthouseAudit | None:
        """Get specific audit."""
        audit_data = self.audits.get(audit_id)
        if not audit_data:
            return None
        return LighthouseAudit(
            id=audit_id,
            title=audit_data.get("title", ""),
            description=audit_data.get("description", ""),
            score=audit_data.get("score"),
            score_display_mode=audit_data.get("scoreDisplayMode"),
            numeric_value=audit_data.get("numericValue"),
            numeric_unit=audit_data.get("numericUnit"),
            display_value=audit_data.get("displayValue"),
        )

    def get_failed_audits(self, category: str = None) -> list[LighthouseAudit]:
        """Get failed audits."""
        failed = []
        for audit_id, audit_data in self.audits.items():
            score = audit_data.get("score")
            if score is not None and score < 0.9:
                failed.append(LighthouseAudit(
                    id=audit_id,
                    title=audit_data.get("title", ""),
                    description=audit_data.get("description", ""),
                    score=score,
                    display_value=audit_data.get("displayValue"),
                ))
        return sorted(failed, key=lambda x: x.score or 0)


@dataclass
class WebPageTestResult:
    """WebPageTest result data."""
    url: str
    test_id: str
    first_view: dict = field(default_factory=dict)
    repeat_view: dict = field(default_factory=dict)

    @property
    def ttfb(self) -> float:
        return self.first_view.get("msFirstByte", 0)

    @property
    def start_render(self) -> float:
        return self.first_view.get("msStartRender", 0)

    @property
    def load_time(self) -> float:
        return self.first_view.get("msLoad", 0)

    @property
    def dom_content_loaded(self) -> float:
        return self.first_view.get("msDOMContentLoaded", 0)

    @property
    def fully_loaded(self) -> float:
        return self.first_view.get("msFullyLoaded", 0)


class AuditAnalyzer:
    """Analyze Lighthouse and WebPageTest results."""

    @staticmethod
    def analyze_lighthouse(report: LighthouseReport) -> dict:
        """Analyze Lighthouse report."""
        return {
            "scores": {
                "performance": report.performance_score,
                "accessibility": report.accessibility_score,
                "best_practices": report.best_practices_score,
                "seo": report.seo_score,
            },
            "overall": round(sum([
                report.performance_score,
                report.accessibility_score,
                report.best_practices_score,
                report.seo_score
            ]) / 4 * 100, 1),
            "failed_audits": [a.to_dict() for a in report.get_failed_audits()],
            "key_metrics": AuditAnalyzer._extract_key_metrics(report),
        }

    @staticmethod
    def _extract_key_metrics(report: LighthouseReport) -> dict:
        """Extract Core Web Vitals from Lighthouse."""
        metrics = {}
        metric_map = {
            "largest-contentful-paint": "LCP",
            "total-blocking-time": "TBT",
            "cumulative-layout-shift": "CLS",
            "first-contentful-paint": "FCP",
            "speed-index": "Speed Index",
            "interactive": "TTI",
            "server-response-time": "TTFB",
        }
        for audit_id, name in metric_map.items():
            audit = report.get_audit(audit_id)
            if audit:
                metrics[name] = {
                    "value": audit.numeric_value,
                    "display": audit.display_value,
                    "rating": audit.rating,
                }
        return metrics

    @staticmethod
    def generate_lighthouse_config() -> dict:
        """Generate Lighthouse CI configuration."""
        return {
            "ci": {
                "collect": {
                    "url": ["http://localhost:3000", "http://localhost:3000/about"],
                    "numberOfRuns": 3,
                    "settings": {
                        "preset": "desktop",
                        "throttling": {
                            "rttMs": 40,
                            "throughputKbps": 10240,
                            "cpuSlowdownMultiplier": 1,
                        }
                    }
                },
                "assert": {
                    "assertions": {
                        "categories:performance": ["error", {"minScore": 0.9}],
                        "categories:accessibility": ["error", {"minScore": 0.9}],
                        "categories:best-practices": ["error", {"minScore": 0.9}],
                        "categories:seo": ["error", {"minScore": 0.9}],
                        "largest-contentful-paint": ["error", {"maxNumericValue": 2500}],
                        "total-blocking-time": ["error", {"maxNumericValue": 200}],
                        "cumulative-layout-shift": ["error", {"maxNumericValue": 0.1}],
                    }
                },
                "upload": {
                    "target": "temporary-public-storage"
                }
            }
        }

    @staticmethod
    def analyze_webpagetest(result: WebPageTestResult) -> dict:
        """Analyze WebPageTest result."""
        return {
            "url": result.url,
            "test_id": result.test_id,
            "first_view": {
                "ttfb": result.ttfb,
                "start_render": result.start_render,
                "dom_content_loaded": result.dom_content_loaded,
                "load_time": result.load_time,
                "fully_loaded": result.fully_loaded,
            },
            "performance_grade": AuditAnalyzer._calculate_grade(result.ttfb, result.start_render, result.load_time),
        }

    @staticmethod
    def _calculate_grade(ttfb: float, start_render: float, load_time: float) -> str:
        """Calculate performance grade."""
        score = 0
        if ttfb < 200:
            score += 40
        elif ttfb < 600:
            score += 20
        if start_render < 1000:
            score += 30
        elif start_render < 3000:
            score += 15
        if load_time < 3000:
            score += 30
        elif load_time < 5000:
            score += 15
        
        if score >= 80:
            return "A"
        elif score >= 60:
            return "B"
        elif score >= 40:
            return "C"
        elif score >= 20:
            return "D"
        return "F"

    @staticmethod
    def generate_wpt_config() -> dict:
        """Generate WebPageTest configuration."""
        return {
            "url": "https://example.com",
            "location": "Dulles_MotoG4",
            "runs": 3,
            "firstViewOnly": False,
            "video": True,
            "debug": False,
            "lighthouse": True,
            "pagespeed": True,
        }

    @staticmethod
    def compare_runs(runs: list[LighthouseReport]) -> dict:
        """Compare multiple Lighthouse runs."""
        if not runs:
            return {}

        scores = {
            "performance": [r.performance_score for r in runs],
            "accessibility": [r.accessibility_score for r in runs],
            "best_practices": [r.best_practices_score for r in runs],
            "seo": [r.seo_score for r in runs],
        }

        return {
            "runs": len(runs),
            "average_scores": {k: round(sum(v) / len(v) * 100, 1) for k, v in scores.items()},
            "min_scores": {k: round(min(v) * 100, 1) for k, v in scores.items()},
            "max_scores": {k: round(max(v) * 100, 1) for k, v in scores.items()},
        }
