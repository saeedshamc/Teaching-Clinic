# راه‌حل تمرین‌ها — جلسهٔ ۲۰۰

## آسان

### ۱. hreflang check

```python
if 'hreflang' in html:
    checks.append(SEOCheck(
        name="Hreflang tags present", category="international",
        passed=True, severity="low"
    ))
else:
    checks.append(SEOCheck(
        name="Missing hreflang", category="international",
        passed=False, severity="medium",
        recommendation="Add hreflang for multilingual pages"
    ))
```

### ۲. TTFB analysis

```python
# Already implemented in THRESHOLDS and analyze_page
# Just ensure it's included in the analysis
```

### ۳. check_multiple_pages

```python
def check_multiple_pages(self, pages: list[PageMetrics]) -> list[dict]:
    return [self.check_page(p) for p in pages]
```

## متوسط

### ۴. hreflang checking

```python
def check_hreflang(html: str) -> list[SEOCheck]:
    checks = []
    import re
    hreflangs = re.findall(r'hreflang=["\']([^"\']+)["\']', html)
    if hreflangs:
        checks.append(SEOCheck(
            name=f"Found {len(hreflangs)} hreflang tags",
            category="international", passed=True, severity="low"
        ))
        # Check for self-referencing
        if 'hreflang="en"' in html and 'hreflang="x-default"' in html:
            checks.append(SEOCheck(
                name="Self-referencing and x-default present",
                category="international", passed=True, severity="low"
            ))
    return checks
```

### ۵. Lighthouse parser

```python
class LighthouseParser:
    @staticmethod
    def parse(lighthouse_json: dict) -> PageMetrics:
        audits = lighthouse_json.get("audits", {})
        return PageMetrics(
            url=lighthouse_json.get("finalUrl", ""),
            lcp=audits.get("largest-contentful-paint", {}).get("numericValue", 0),
            fcp=audits.get("first-contentful-paint", {}).get("numericValue", 0),
            cls=audits.get("cumulative-layout-shift", {}).get("numericValue", 0),
            ttfb=audits.get("server-response-time", {}).get("numericValue", 0),
        )
```

### ۶. Chart data

```python
def generate_chart_data(comparison: dict) -> dict:
    return {
        "labels": list(comparison["improvements"].keys()),
        "datasets": [{
            "label": "Improvement %",
            "data": [v["change_percent"] for v in comparison["improvements"].values()]
        }]
    }
```

## سخت

### ۷. SEO Trend Analyzer

```python
class SEOTrendAnalyzer:
    def __init__(self):
        self.history = []
    
    def add_snapshot(self, date: str, score: float, checks: list[SEOCheck]):
        self.history.append({
            "date": date, "score": score,
            "passed": sum(1 for c in checks if c.passed),
            "total": len(checks)
        })
    
    def get_trend(self) -> str:
        if len(self.history) < 2:
            return "insufficient_data"
        recent = self.history[-1]["score"]
        previous = self.history[-2]["score"]
        if recent > previous + 5: return "improving"
        elif recent < previous - 5: return "declining"
        return "stable"
```

### ۸. Performance Regression Detector

```python
class PerformanceRegressionDetector:
    THRESHOLD = 0.10  # 10%
    
    def detect(self, before: PageMetrics, after: PageMetrics) -> list[str]:
        regressions = []
        for metric in ["lcp", "inp", "cls", "fcp", "ttfb"]:
            b, a = getattr(before, metric), getattr(after, metric)
            if b > 0 and (a - b) / b > self.THRESHOLD:
                regressions.append(f"{metric.upper()} regressed by {((a-b)/b*100):.1f}%")
        return regressions
```

### ۹. SEO Report Generator

```python
class SEOReportGenerator:
    def generate_html(self, report: dict) -> str:
        return f"""<!DOCTYPE html>
<html><head><title>SEO Report</title>
<style>body {{ font-family: sans-serif; max-width: 800px; margin: 0 auto; }}</style>
</head><body>
<h1>SEO & Performance Report</h1>
<p>Grade: <strong>{report['overall_grade']}</strong></p>
<h2>SEO</h2>
<p>Passed: {report['seo']['passed']}/{report['seo']['total']}</p>
<h2>Core Web Vitals</h2>
<table><tr><th>Metric</th><th>Value</th><th>Rating</th></tr>
{''.join(f'<tr><td>{v["name"]}</td><td>{v["value"]}{v["unit"]}</td><td>{v["rating"]}</td></tr>' for v in report['core_web_vitals'])}
</table>
</body></html>"""
```
