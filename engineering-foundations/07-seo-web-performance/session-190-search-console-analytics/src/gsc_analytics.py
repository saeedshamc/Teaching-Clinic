"""Google Search Console and Analytics setup and reporting."""
from dataclasses import dataclass, field


@dataclass
class GSCProperty:
    """Google Search Console property configuration."""
    property_url: str
    verification_method: str = "html_tag"  # html_tag, dns, analytics, tag_manager
    verification_code: str = None
    user: str = None

    def to_verification_html(self) -> str:
        """Generate HTML verification tag."""
        if self.verification_method == "html_tag" and self.verification_code:
            return f'<meta name="google-site-verification" content="{self.verification_code}">'
        return ""

    def to_dns_record(self) -> str:
        """Generate DNS verification record."""
        if self.verification_method == "dns" and self.verification_code:
            return f"TXT record: google-site-verification={self.verification_code}"
        return ""


@dataclass
class GSCReport:
    """Search Console report data."""
    property_url: str
    date_range: tuple[str, str]
    clicks: int = 0
    impressions: int = 0
    ctr: float = 0.0
    position: float = 0.0
    pages: list[dict] = field(default_factory=list)
    queries: list[dict] = field(default_factory=list)
    countries: list[dict] = field(default_factory=list)
    devices: list[dict] = field(default_factory=list)

    @property
    def avg_ctr(self) -> float:
        return self.ctr / 100 if self.ctr > 1 else self.ctr

    def to_dict(self) -> dict:
        return {
            "property": self.property_url,
            "date_range": self.date_range,
            "clicks": self.clicks,
            "impressions": self.impressions,
            "ctr": self.ctr,
            "avg_ctr": self.avg_ctr,
            "position": self.position,
            "pages": self.pages[:20],
            "queries": self.queries[:20],
            "countries": self.countries[:10],
            "devices": self.devices,
        }


@dataclass
class GA4Property:
    """Google Analytics 4 property."""
    measurement_id: str  # G-XXXXXXXXXX
    property_id: str = None
    stream_id: str = None

    def to_gtag_config(self) -> str:
        """Generate gtag.js config."""
        return f"""<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id={self.measurement_id}"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){{dataLayer.push(arguments);}}
  gtag('js', new Date());
  gtag('config', '{self.measurement_id}');
</script>"""

    def to_gtm_config(self) -> str:
        """Generate GTM config."""
        return f"""<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){{w[l]=w[l]||[];w[l].push({{'gtm.start':
new Date().getTime(),event:'gtm.js'}});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
}})(window,document,'script','dataLayer','GTM-XXXXXXX');</script>
<!-- End Google Tag Manager -->"""


@dataclass
class SEOMetric:
    """SEO performance metric."""
    name: str
    value: float
    unit: str = ""
    trend: str = "stable"  # up, down, stable
    change_pct: float = 0.0

    def to_dict(self) -> dict:
        return {
            "name": self.name,
            "value": self.value,
            "unit": self.unit,
            "trend": self.trend,
            "change_pct": self.change_pct,
        }


class GSCAnalyzer:
    """Analyze Search Console data."""

    @staticmethod
    def analyze_performance(report: GSCReport) -> dict:
        """Analyze GSC performance data."""
        return {
            "summary": {
                "total_clicks": report.clicks,
                "total_impressions": report.impressions,
                "avg_ctr": round(report.avg_ctr * 100, 2),
                "avg_position": round(report.position, 1),
            },
            "top_pages": sorted(report.pages, key=lambda x: x.get("clicks", 0), reverse=True)[:10],
            "top_queries": sorted(report.queries, key=lambda x: x.get("clicks", 0), reverse=True)[:10],
            "ctr_analysis": GSCAnalyzer._analyze_ctr(report),
            "position_analysis": GSCAnalyzer._analyze_position(report),
        }

    @staticmethod
    def _analyze_ctr(report: GSCReport) -> dict:
        """Analyze CTR patterns."""
        if not report.queries:
            return {"message": "No query data"}

        # Find queries with high impressions but low CTR
        opportunities = []
        for q in report.queries:
            impressions = q.get("impressions", 0)
            clicks = q.get("clicks", 0)
            ctr = clicks / impressions if impressions > 0 else 0
            position = q.get("position", 0)

            if impressions > 100 and ctr < 0.02 and position <= 10:
                opportunities.append({
                    "query": q.get("query", ""),
                    "impressions": impressions,
                    "clicks": clicks,
                    "ctr": round(ctr * 100, 2),
                    "position": round(position, 1),
                    "issue": "High impressions, low CTR — improve title/description",
                })

        return {
            "ctr_opportunities": sorted(opportunities, key=lambda x: x["impressions"], reverse=True)[:10],
            "avg_ctr": round(report.avg_ctr * 100, 2),
        }

    @staticmethod
    def _analyze_position(report: GSCReport) -> dict:
        """Analyze position patterns."""
        if not report.queries:
            return {"message": "No query data"}

        # Find queries near page 1 (positions 4-20)
        page1_opportunities = []
        for q in report.queries:
            position = q.get("position", 0)
            impressions = q.get("impressions", 0)
            if 4 <= position <= 20 and impressions > 50:
                page1_opportunities.append({
                    "query": q.get("query", ""),
                    "position": round(position, 1),
                    "impressions": impressions,
                    "clicks": q.get("clicks", 0),
                    "potential": "Near page 1 — optimize for top 3",
                })

        return {
            "page1_opportunities": sorted(page1_opportunities, key=lambda x: x["impressions"], reverse=True)[:10],
        }

    @staticmethod
    def generate_gsc_setup_guide() -> str:
        """Generate GSC setup guide."""
        return """# Google Search Console Setup

## 1. Add Property
- Go to https://search.google.com/search-console
- Click "Add property"
- Choose "Domain" (recommended) or "URL prefix"

## 2. Verify Ownership
- HTML tag: Add meta tag to <head>
- DNS record: Add TXT record to DNS
- Google Analytics: Use existing GA property
- Google Tag Manager: Use existing GTM container

## 3. Submit Sitemap
- Go to Sitemaps section
- Enter sitemap URL: https://example.com/sitemap.xml
- Click Submit

## 4. Request Indexing
- Use URL Inspection tool
- Enter URL to inspect
- Click "Request Indexing"

## 5. Monitor
- Performance report: clicks, impressions, CTR, position
- Coverage report: indexed pages, errors
- Enhancements: structured data, AMP, etc.
- Security & Manual Actions: penalties"""

    @staticmethod
    def generate_ga4_setup_guide() -> str:
        """Generate GA4 setup guide."""
        return """# Google Analytics 4 Setup

## 1. Create Property
- Go to https://analytics.google.com
- Click "Admin" → "Create Property"
- Enter property name, timezone, currency

## 2. Add Data Stream
- Click "Data Streams" → "Add Stream" → "Web"
- Enter website URL and stream name
- Copy Measurement ID (G-XXXXXXXXXX)

## 3. Install gtag.js
```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

## 4. Link to Search Console
- GA4 → Admin → Product Links → Search Console Links
- Click "Link" → Choose GSC property
- Select web stream

## 5. Set Up Conversions
- Admin → Events → Mark as conversion
- Common conversions: purchase, sign_up, generate_lead"""

    @staticmethod
    def generate_seo_dashboard_metrics() -> list[SEOMetric]:
        """Generate SEO dashboard metrics."""
        return [
            SEOMetric(name="Organic Clicks", value=0, unit="clicks", trend="stable"),
            SEOMetric(name="Organic Impressions", value=0, unit="impressions", trend="stable"),
            SEOMetric(name="Average CTR", value=0, unit="%", trend="stable"),
            SEOMetric(name="Average Position", value=0, unit="", trend="stable"),
            SEOMetric(name="Indexed Pages", value=0, unit="pages", trend="stable"),
            SEOMetric(name="Crawl Errors", value=0, unit="errors", trend="stable"),
            SEOMetric(name="Core Web Vitals", value=0, unit="score", trend="stable"),
            SEOMetric(name="Backlinks", value=0, unit="links", trend="stable"),
        ]


class AnalyticsTracker:
    """Track SEO-related events in analytics."""

    @staticmethod
    def generate_event_code(event_name: str, params: dict = None) -> str:
        """Generate GA4 event tracking code."""
        params_str = ", ".join(f"'{k}': '{v}'" for k, v in (params or {}).items())
        return f"gtag('event', '{event_name}', {{{params_str}}});"

    @staticmethod
    def generate_seo_events() -> dict:
        """Generate common SEO tracking events."""
        return {
            "organic_landing": {
                "event": "page_view",
                "params": {"traffic_type": "organic"}
            },
            "site_search": {
                "event": "search",
                "params": {"search_term": "{{search_term}}"}
            },
            "outbound_click": {
                "event": "click",
                "params": {"link_url": "{{link_url}}", "link_domain": "{{link_domain}}"}
            },
            "file_download": {
                "event": "file_download",
                "params": {"file_name": "{{file_name}}", "file_extension": "{{file_extension}}"}
            },
            "scroll_depth": {
                "event": "scroll",
                "params": {"percent_scrolled": "{{percent_scrolled}}"}
            },
        }
