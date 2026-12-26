"""Core Web Vitals: metrics, thresholds, and analysis tools.

LCP (Largest Contentful Paint), INP (Interaction to Next Paint), CLS (Cumulative Layout Shift)
plus supporting metrics: FCP, TTFB, TBT.
"""
import json
import statistics
from dataclasses import dataclass, field


# Google thresholds (as of 2024)
THRESHOLDS = {
    "LCP": {"good": 2500, "poor": 4000, "unit": "ms"},
    "INP": {"good": 200, "poor": 500, "unit": "ms"},
    "CLS": {"good": 0.1, "poor": 0.25, "unit": ""},
    "FCP": {"good": 1800, "poor": 3000, "unit": "ms"},
    "TTFB": {"good": 800, "poor": 1800, "unit": "ms"},
    "TBT": {"good": 200, "poor": 600, "unit": "ms"},
}


@dataclass
class MetricValue:
    """A single metric measurement."""
    name: str
    value: float
    unit: str = "ms"
    rating: str = None  # good, needs_improvement, poor
    url: str = None
    timestamp: str = None

    def __post_init__(self):
        if self.rating is None:
            self.rating = MetricValue.rate(self.name, self.value)

    @staticmethod
    def rate(metric_name: str, value: float) -> str:
        thresholds = THRESHOLDS.get(metric_name)
        if not thresholds:
            return "unknown"
        if value <= thresholds["good"]:
            return "good"
        elif value <= thresholds["poor"]:
            return "needs_improvement"
        else:
            return "poor"

    def to_dict(self) -> dict:
        return {
            "name": self.name,
            "value": self.value,
            "unit": self.unit,
            "rating": self.rating,
            "url": self.url,
        }


@dataclass
class CWVReport:
    """Core Web Vitals report for a page or site."""
    url: str
    lcp: MetricValue = None
    inp: MetricValue = None
    cls: MetricValue = None
    fcp: MetricValue = None
    ttfb: MetricValue = None
    tbt: MetricValue = None
    data_source: str = "lab"  # lab or field
    device: str = "desktop"
    connection: str = "4g"

    @property
    def overall_rating(self) -> str:
        ratings = []
        for metric in [self.lcp, self.inp, self.cls]:
            if metric:
                ratings.append(metric.rating)
        if "poor" in ratings:
            return "poor"
        elif "needs_improvement" in ratings:
            return "needs_improvement"
        elif ratings:
            return "good"
        return "unknown"

    @property
    def passing(self) -> bool:
        return self.overall_rating == "good"

    def to_dict(self) -> dict:
        return {
            "url": self.url,
            "data_source": self.data_source,
            "device": self.device,
            "connection": self.connection,
            "overall_rating": self.overall_rating,
            "passing": self.passing,
            "metrics": {
                "lcp": self.lcp.to_dict() if self.lcp else None,
                "inp": self.inp.to_dict() if self.inp else None,
                "cls": self.cls.to_dict() if self.cls else None,
                "fcp": self.fcp.to_dict() if self.fcp else None,
                "ttfb": self.ttfb.to_dict() if self.ttfb else None,
                "tbt": self.tbt.to_dict() if self.tbt else None,
            }
        }


@dataclass
class FieldDataPoint:
    """Real user monitoring (RUM) data point."""
    url: str
    lcp: float = None
    inp: float = None
    cls: float = None
    fcp: float = None
    ttfb: float = None
    device: str = "mobile"
    connection: str = "4g"
    country: str = None
    timestamp: str = None


class CWVAnalyzer:
    """Analyze CWV metrics and generate recommendations."""

    @staticmethod
    def analyze_page(url: str, lcp: float, inp: float, cls: float,
                     fcp: float = None, ttfb: float = None,
                     data_source: str = "lab", device: str = "desktop") -> CWVReport:
        """Create a CWV report from raw metric values."""
        report = CWVReport(
            url=url,
            data_source=data_source,
            device=device,
            lcp=MetricValue("LCP", lcp),
            inp=MetricValue("INP", inp),
            cls=MetricValue("CLS", cls, unit=""),
        )
        if fcp is not None:
            report.fcp = MetricValue("FCP", fcp)
        if ttfb is not None:
            report.ttfb = MetricValue("TTFB", ttfb)
        return report

    @staticmethod
    def analyze_field_data(data_points: list[FieldDataPoint]) -> dict:
        """Aggregate RUM data into p75 percentiles (Google uses p75)."""
        if not data_points:
            return {"error": "No data points"}

        def percentile(values: list[float], p: int) -> float:
            if not values:
                return None
            sorted_vals = sorted(values)
            k = (len(sorted_vals) - 1) * p / 100
            f = int(k)
            c = min(f + 1, len(sorted_vals) - 1)
            return sorted_vals[f] + (k - f) * (sorted_vals[c] - sorted_vals[f])

        lcp_vals = [d.lcp for d in data_points if d.lcp is not None]
        inp_vals = [d.inp for d in data_points if d.inp is not None]
        cls_vals = [d.cls for d in data_points if d.cls is not None]
        fcp_vals = [d.fcp for d in data_points if d.fcp is not None]
        ttfb_vals = [d.ttfb for d in data_points if d.ttfb is not None]

        # p75 is what Google uses for CWV assessment
        result = {
            "sample_size": len(data_points),
            "p75": {
                "LCP": percentile(lcp_vals, 75) if lcp_vals else None,
                "INP": percentile(inp_vals, 75) if inp_vals else None,
                "CLS": percentile(cls_vals, 75) if cls_vals else None,
                "FCP": percentile(fcp_vals, 75) if fcp_vals else None,
                "TTFB": percentile(ttfb_vals, 75) if ttfb_vals else None,
            },
            "devices": list(set(d.device for d in data_points)),
            "connections": list(set(d.connection for d in data_points)),
        }

        # Rate each p75 metric
        for metric_name, value in result["p75"].items():
            if value is not None:
                result["p75"][metric_name] = {
                    "value": round(value, 3),
                    "rating": MetricValue.rate(metric_name, value),
                    "thresholds": THRESHOLDS.get(metric_name, {}),
                }

        return result

    @staticmethod
    def recommendations(report: CWVReport) -> list[dict]:
        """Generate actionable recommendations based on CWV report."""
        recs = []

        if report.lcp and report.lcp.rating != "good":
            recs.append({
                "metric": "LCP",
                "severity": report.lcp.rating,
                "recommendations": [
                    "Preload the LCP image with <link rel='preload'>",
                    "Use CDN for faster asset delivery",
                    "Optimize image format (WebP/AVIF)",
                    "Remove render-blocking resources",
                    "Improve server response time (TTFB)",
                ]
            })

        if report.inp and report.inp.rating != "good":
            recs.append({
                "metric": "INP",
                "severity": report.inp.rating,
                "recommendations": [
                    "Break up long tasks (>50ms)",
                    "Use web workers for heavy computation",
                    "Debounce/throttle event handlers",
                    "Reduce JavaScript bundle size",
                    "Use requestIdleCallback for non-critical work",
                ]
            })

        if report.cls and report.cls.rating != "good":
            recs.append({
                "metric": "CLS",
                "severity": report.cls.rating,
                "recommendations": [
                    "Set explicit width/height on images and videos",
                    "Reserve space for ads and embeds",
                    "Avoid inserting content above existing content",
                    "Use CSS aspect-ratio for responsive elements",
                    "Preload fonts to prevent FOIT/FOUT shifts",
                ]
            })

        if report.fcp and report.fcp.rating != "good":
            recs.append({
                "metric": "FCP",
                "severity": report.fcp.rating,
                "recommendations": [
                    "Reduce server response time",
                    "Inline critical CSS",
                    "Remove render-blocking JavaScript",
                    "Preconnect to required origins",
                ]
            })

        if report.ttfb and report.ttfb.rating != "good":
            recs.append({
                "metric": "TTFB",
                "severity": report.ttfb.rating,
                "recommendations": [
                    "Use CDN with edge caching",
                    "Optimize database queries",
                    "Enable server-side caching",
                    "Reduce serverless cold starts",
                ]
            })

        return recs

    @staticmethod
    def compare_reports(before: CWVReport, after: CWVReport) -> dict:
        """Compare two CWV reports (before/after optimization)."""
        improvements = {}
        for metric_name in ["lcp", "inp", "cls", "fcp", "ttfb", "tbt"]:
            before_metric = getattr(before, metric_name)
            after_metric = getattr(after, metric_name)
            if before_metric and after_metric:
                delta = before_metric.value - after_metric.value
                pct = (delta / before_metric.value * 100) if before_metric.value > 0 else 0
                improvements[metric_name.upper()] = {
                    "before": {"value": before_metric.value, "rating": before_metric.rating},
                    "after": {"value": after_metric.value, "rating": after_metric.rating},
                    "delta": round(delta, 3),
                    "delta_pct": round(pct, 1),
                    "improved": delta > 0,
                }
        return {
            "url": before.url,
            "before_rating": before.overall_rating,
            "after_rating": after.overall_rating,
            "rating_changed": before.overall_rating != after.overall_rating,
            "improvements": improvements,
        }


class CWVThresholds:
    """Google CWV thresholds reference."""

    @staticmethod
    def get(metric: str) -> dict:
        return THRESHOLDS.get(metric, {})

    @staticmethod
    def all() -> dict:
        return THRESHOLDS

    @staticmethod
    def is_passing(metric: str, value: float) -> bool:
        t = THRESHOLDS.get(metric)
        if not t:
            return False
        return value <= t["good"]

    @staticmethod
    def is_poor(metric: str, value: float) -> bool:
        t = THRESHOLDS.get(metric)
        if not t:
            return False
        return value > t["poor"]
