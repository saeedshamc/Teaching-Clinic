"""Rendering strategies: SSR, SSG, ISR, CSR and their SEO/performance tradeoffs."""
from dataclasses import dataclass, field
from enum import Enum


class RenderingStrategy(Enum):
    SSR = "ssr"  # Server-Side Rendering
    SSG = "ssg"  # Static Site Generation
    ISR = "isr"  # Incremental Static Regeneration
    CSR = "csr"  # Client-Side Rendering
    SSG_ON_DEMAND = "ssg_on_demand"  # SSG with on-demand revalidation


@dataclass
class RenderingConfig:
    """Configuration for a rendering strategy."""
    strategy: RenderingStrategy
    revalidate_seconds: int = None  # ISR only
    fallback: str = None  # ISR fallback: "blocking" or true
    dynamic_params: bool = True  # ISR/SSG dynamic params

    def to_dict(self) -> dict:
        result = {"strategy": self.strategy.value}
        if self.revalidate_seconds:
            result["revalidate"] = self.revalidate_seconds
        if self.fallback:
            result["fallback"] = self.fallback
        if not self.dynamic_params:
            result["dynamicParams"] = False
        return result


@dataclass
class PageMetrics:
    """Metrics for a rendered page."""
    strategy: RenderingStrategy
    ttfb: float = None  # ms
    fcp: float = None
    lcp: float = None
    seo_score: float = None  # 0-100
    content_in_html: bool = True  # Is content in initial HTML?
    requires_js: bool = False

    def to_dict(self) -> dict:
        return {
            "strategy": self.strategy.value,
            "ttfb": self.ttfb,
            "fcp": self.fcp,
            "lcp": self.lcp,
            "seo_score": self.seo_score,
            "content_in_html": self.content_in_html,
            "requires_js": self.requires_js,
        }


# Strategy comparison data
STRATEGY_COMPARISON = {
    RenderingStrategy.SSR: {
        "seo": "excellent",
        "performance": "good",
        "scalability": "medium",
        "cost": "medium",
        "use_case": "Dynamic content, personalized pages, real-time data",
        "content_in_html": True,
        "requires_js": False,
        "ttfb_range": "100-500ms",
    },
    RenderingStrategy.SSG: {
        "seo": "excellent",
        "performance": "excellent",
        "scalability": "excellent",
        "cost": "low",
        "use_case": "Content sites, blogs, documentation, marketing pages",
        "content_in_html": True,
        "requires_js": False,
        "ttfb_range": "10-50ms (CDN)",
    },
    RenderingStrategy.ISR: {
        "seo": "excellent",
        "performance": "excellent",
        "scalability": "excellent",
        "cost": "low",
        "use_case": "E-commerce, news, content that updates periodically",
        "content_in_html": True,
        "requires_js": False,
        "ttfb_range": "10-50ms (CDN) + revalidation",
    },
    RenderingStrategy.CSR: {
        "seo": "poor",
        "performance": "medium",
        "scalability": "excellent",
        "cost": "low",
        "use_case": "SPAs, dashboards, admin panels, app-like experiences",
        "content_in_html": False,
        "requires_js": True,
        "ttfb_range": "50-200ms (empty HTML)",
    },
    RenderingStrategy.SSG_ON_DEMAND: {
        "seo": "excellent",
        "performance": "good",
        "scalability": "medium",
        "cost": "medium",
        "use_case": "Large content sites, user-generated content",
        "content_in_html": True,
        "requires_js": False,
        "ttfb_range": "100-1000ms (first visit)",
    },
}


class RenderingAnalyzer:
    """Analyze rendering strategy suitability."""

    @staticmethod
    def recommend_strategy(content_type: str, update_frequency: str,
                           personalization: bool = False,
                           user_count: str = "medium") -> RenderingStrategy:
        """Recommend best rendering strategy."""
        if personalization:
            return RenderingStrategy.SSR

        if content_type in ["blog", "docs", "marketing", "landing"]:
            if update_frequency in ["rare", "weekly", "monthly"]:
                return RenderingStrategy.SSG
            elif update_frequency in ["daily", "hourly"]:
                return RenderingStrategy.ISR
            else:
                return RenderingStrategy.SSR

        if content_type in ["news", "ecommerce", "forum"]:
            if update_frequency in ["real-time", "hourly"]:
                return RenderingStrategy.ISR
            else:
                return RenderingStrategy.SSG

        if content_type in ["dashboard", "admin", "app"]:
            return RenderingStrategy.CSR

        if user_count == "high" and content_type == "content":
            return RenderingStrategy.SSG_ON_DEMAND

        return RenderingStrategy.SSR

    @staticmethod
    def compare_strategies() -> dict:
        """Get comparison of all strategies."""
        return {s.value: {**data, "strategy": s.value} for s, data in STRATEGY_COMPARISON.items()}

    @staticmethod
    def seo_impact(strategy: RenderingStrategy) -> dict:
        """Analyze SEO impact of a strategy."""
        data = STRATEGY_COMPARISON[strategy]
        return {
            "strategy": strategy.value,
            "seo_score": data["seo"],
            "content_in_html": data["content_in_html"],
            "requires_js": data["requires_js"],
            "crawlability": "excellent" if data["content_in_html"] else "poor",
            "indexing": "immediate" if data["content_in_html"] else "delayed (JS rendering)",
            "recommendations": RenderingAnalyzer._seo_recommendations(strategy)
        }

    @staticmethod
    def _seo_recommendations(strategy: RenderingStrategy) -> list[str]:
        """SEO recommendations for a strategy."""
        if strategy == RenderingStrategy.CSR:
            return [
                "Use SSR or SSG for SEO-critical pages",
                "Implement dynamic rendering for bots",
                "Ensure content is in initial HTML",
                "Use prerendering for key pages",
            ]
        elif strategy == RenderingStrategy.SSR:
            return [
                "Ensure server renders full content",
                "Minimize client-side hydration",
                "Use streaming for faster TTFB",
            ]
        elif strategy == RenderingStrategy.SSG:
            return [
                "Rebuild on content changes",
                "Use ISR for dynamic updates",
                "Ensure build includes all pages",
            ]
        elif strategy == RenderingStrategy.ISR:
            return [
                "Set appropriate revalidate times",
                "Use fallback for new pages",
                "Monitor revalidation frequency",
            ]
        return []

    @staticmethod
    def performance_impact(strategy: RenderingStrategy) -> dict:
        """Analyze performance impact."""
        data = STRATEGY_COMPARISON[strategy]
        return {
            "strategy": strategy.value,
            "performance": data["performance"],
            "ttfb_range": data["ttfb_range"],
            "scalability": data["scalability"],
            "cost": data["cost"],
        }


class NextJSConfig:
    """Next.js rendering configuration helpers."""

    @staticmethod
    def get_static_props() -> str:
        """Generate getStaticProps for SSG."""
        return """export async function getStaticProps() {
  const res = await fetch('https://api.example.com/data');
  const data = await res.json();
  return { props: { data } };
}"""

    @staticmethod
    def get_static_paths() -> str:
        """Generate getStaticPaths for SSG."""
        return """export async function getStaticPaths() {
  const res = await fetch('https://api.example.com/posts');
  const posts = await res.json();
  const paths = posts.map((post) => ({ params: { slug: post.slug } }));
  return { paths, fallback: 'blocking' };
}"""

    @staticmethod
    def get_server_side_props() -> str:
        """Generate getServerSideProps for SSR."""
        return """export async function getServerSideProps(context) {
  const res = await fetch(`https://api.example.com/data/${context.params.id}`);
  const data = await res.json();
  return { props: { data } };
}"""

    @staticmethod
    def get_isr_config(revalidate: int = 60) -> str:
        """Generate ISR configuration."""
        return f"""export async function getStaticProps() {{
  const res = await fetch('https://api.example.com/data');
  const data = await res.json();
  return {{
    props: {{ data }},
    revalidate: {revalidate},  // ISR: revalidate every {revalidate}s
  }};
}}"""

    @staticmethod
    def get_revalidate_config() -> str:
        """Generate on-demand revalidation API route."""
        return """// pages/api/revalidate.js
export default async function handler(req, res) {
  if (req.query.secret !== process.env.REVALIDATE_SECRET) {
    return res.status(401).json({ message: 'Invalid token' });
  }
  try {
    await res.revalidate(req.query.path);
    return res.json({ revalidated: true });
  } catch (err) {
    return res.status(500).json({ message: 'Error revalidating' });
  }
}"""
