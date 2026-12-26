"""Search engine crawler simulation and SEO fundamentals."""
import re, time, hashlib
from dataclasses import dataclass, field
from urllib.parse import urlparse, urljoin
from collections import deque

USER_AGENTS = {
    "googlebot": "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
    "bingbot": "Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)",
    "duckduckbot": "DuckDuckBot/1.1; (+http://duckduckgo.com/duckduckbot.html)",
}

@dataclass
class CrawlResult:
    url: str
    status: int
    content_type: str
    content_length: int
    has_title: bool
    has_meta_description: bool
    has_h1: bool
    has_canonical: bool
    has_robots_meta: bool
    response_time: float
    redirect_chain: list[str] = field(default_factory=list)

@dataclass
class PageAnalysis:
    url: str
    title: str = None
    meta_description: str = None
    h1_tags: list[str] = field(default_factory=list)
    canonical: str = None
    robots_meta: str = None
    word_count: int = 0
    internal_links: list[str] = field(default_factory=list)
    external_links: list[str] = field(default_factory=list)
    images: int = 0
    images_with_alt: int = 0

class HTMLParser:
    """Simple HTML parser for SEO analysis."""

    @staticmethod
    def extract_title(html: str) -> str | None:
        match = re.search(r'<title[^>]*>(.*?)</title>', html, re.IGNORECASE | re.DOTALL)
        return match.group(1).strip() if match else None

    @staticmethod
    def extract_meta_description(html: str) -> str | None:
        match = re.search(
            r'<meta[^>]+name=["\']description["\'][^>]+content=["\']([^"\']*)["\']',
            html, re.IGNORECASE)
        if not match:
            match = re.search(
                r'<meta[^>]+content=["\']([^"\']*)["\'][^>]+name=["\']description["\']',
                html, re.IGNORECASE)
        return match.group(1).strip() if match else None

    @staticmethod
    def extract_h1_tags(html: str) -> list[str]:
        return [m.strip() for m in re.findall(r'<h1[^>]*>(.*?)</h1>', html, re.IGNORECASE | re.DOTALL)]

    @staticmethod
    def extract_canonical(html: str) -> str | None:
        match = re.search(
            r'<link[^>]+rel=["\']canonical["\'][^>]+href=["\']([^"\']*)["\']',
            html, re.IGNORECASE)
        if not match:
            match = re.search(
                r'<link[^>]+href=["\']([^"\']*)["\'][^>]+rel=["\']canonical["\']',
                html, re.IGNORECASE)
        return match.group(1).strip() if match else None

    @staticmethod
    def extract_robots_meta(html: str) -> str | None:
        match = re.search(
            r'<meta[^>]+name=["\']robots["\'][^>]+content=["\']([^"\']*)["\']',
            html, re.IGNORECASE)
        return match.group(1).strip() if match else None

    @staticmethod
    def extract_links(html: str, base_url: str) -> tuple[list[str], list[str]]:
        """Extract internal and external links."""
        internal, external = [], []
        base_domain = urlparse(base_url).netloc
        for href in re.findall(r'<a[^>]+href=["\']([^"\']*)["\']', html, re.IGNORECASE):
            if href.startswith(("javascript:", "mailto:", "tel:", "#")):
                continue
            full_url = urljoin(base_url, href)
            parsed = urlparse(full_url)
            if parsed.netloc == base_domain or not parsed.netloc:
                internal.append(full_url)
            else:
                external.append(full_url)
        return internal, external

    @staticmethod
    def count_words(html: str) -> int:
        """Approximate word count (strip tags)."""
        text = re.sub(r'<script[^>]*>.*?</script>', '', html, flags=re.DOTALL | re.IGNORECASE)
        text = re.sub(r'<style[^>]*>.*?</style>', '', text, flags=re.DOTALL | re.IGNORECASE)
        text = re.sub(r'<[^>]+>', ' ', text)
        text = re.sub(r'\s+', ' ', text).strip()
        return len(text.split()) if text else 0

    @staticmethod
    def count_images(html: str) -> tuple[int, int]:
        """Count images and images with alt text."""
        imgs = re.findall(r'<img[^>]*>', html, re.IGNORECASE)
        total = len(imgs)
        with_alt = sum(1 for img in imgs if re.search(r'alt=["\'][^"\']+["\']', img, re.IGNORECASE))
        return total, with_alt

    @staticmethod
    def analyze(html: str, url: str) -> PageAnalysis:
        """Full page analysis."""
        internal, external = HTMLParser.extract_links(html, url)
        img_total, img_alt = HTMLParser.count_images(html)
        return PageAnalysis(
            url=url,
            title=HTMLParser.extract_title(html),
            meta_description=HTMLParser.extract_meta_description(html),
            h1_tags=HTMLParser.extract_h1_tags(html),
            canonical=HTMLParser.extract_canonical(html),
            robots_meta=HTMLParser.extract_robots_meta(html),
            word_count=HTMLParser.count_words(html),
            internal_links=internal,
            external_links=external,
            images=img_total,
            images_with_alt=img_alt,
        )

class Crawler:
    """Simulated search engine crawler."""

    def __init__(self, user_agent: str = "googlebot"):
        self.user_agent = user_agent
        self.visited = set()
        self.queue = deque()
        self.results = []

    def crawl(self, start_url: str, max_pages: int = 10,
              fetcher=None, robots_checker=None) -> list[CrawlResult]:
        """Crawl site starting from URL."""
        self.queue.append(start_url)
        pages_crawled = 0

        while self.queue and pages_crawled < max_pages:
            url = self.queue.popleft()
            if url in self.visited:
                continue
            self.visited.add(url)

            # Check robots.txt
            if robots_checker and not robots_checker.is_allowed(url, self.user_agent):
                continue

            # Fetch page (simulated or real)
            if fetcher:
                html, status, headers = fetcher(url)
            else:
                # Simulated fetch
                html = f"<html><head><title>Page {url}</title></head><body>Content</body></html>"
                status, headers = 200, {"content-type": "text/html"}

            # Analyze
            analysis = HTMLParser.analyze(html, url)
            result = CrawlResult(
                url=url,
                status=status,
                content_type=headers.get("content-type", ""),
                content_length=len(html),
                has_title=bool(analysis.title),
                has_meta_description=bool(analysis.meta_description),
                has_h1=bool(analysis.h1_tags),
                has_canonical=bool(analysis.canonical),
                has_robots_meta=bool(analysis.robots_meta),
                response_time=0.1,
            )
            self.results.append(result)

            # Queue internal links
            for link in analysis.internal_links:
                if link not in self.visited:
                    self.queue.append(link)

            pages_crawled += 1

        return self.results

class RobotsChecker:
    """Check robots.txt rules."""

    def __init__(self, robots_txt: str = ""):
        self.rules = self._parse(robots_txt)

    def _parse(self, text: str) -> list[dict]:
        """Parse robots.txt into rules."""
        rules = []
        current_agent = None
        for line in text.split("\n"):
            line = line.strip()
            if not line or line.startswith("#"):
                continue
            if line.lower().startswith("user-agent:"):
                current_agent = line.split(":", 1)[1].strip().lower()
            elif line.lower().startswith(("allow:", "disallow:")) and current_agent:
                action = line.split(":", 1)[0].strip().lower()
                path = line.split(":", 1)[1].strip()
                rules.append({"agent": current_agent, "action": action, "path": path})
        return rules

    def is_allowed(self, url: str, user_agent: str = "*") -> bool:
        """Check if URL is allowed for user agent."""
        parsed = urlparse(url)
        path = parsed.path or "/"
        agent_lower = user_agent.lower()

        matching = [r for r in self.rules
                    if r["agent"] in [agent_lower, "*", agent_lower.split("bot")[0] + "bot"] or
                    (agent_lower == "googlebot" and r["agent"] == "googlebot")]

        if not matching:
            return True

        disallowed = [r for r in matching if r["action"] == "disallow" and path.startswith(r["path"])]
        allowed = [r for r in matching if r["action"] == "allow" and path.startswith(r["path"])]

        if disallowed and not allowed:
            return False
        if allowed and not disallowed:
            return True
        if disallowed and allowed:
            longest_disallow = max(len(r["path"]) for r in disallowed)
            longest_allow = max(len(r["path"]) for r in allowed)
            return longest_allow >= longest_disallow
        return True

class SEOAuditor:
    """Audit page for SEO issues."""

    @staticmethod
    def audit_page(analysis: PageAnalysis) -> list[dict]:
        """Generate SEO issues list."""
        issues = []

        if not analysis.title:
            issues.append({"severity": "critical", "issue": "Missing title tag"})
        elif len(analysis.title) > 60:
            issues.append({"severity": "warning", "issue": "Title too long ({} chars)".format(len(analysis.title))})
        elif len(analysis.title) < 30:
            issues.append({"severity": "warning", "issue": "Title too short ({} chars)".format(len(analysis.title))})

        if not analysis.meta_description:
            issues.append({"severity": "warning", "issue": "Missing meta description"})
        elif len(analysis.meta_description) > 160:
            issues.append({"severity": "warning", "issue": "Meta description too long"})

        if not analysis.h1_tags:
            issues.append({"severity": "warning", "issue": "Missing H1 tag"})
        elif len(analysis.h1_tags) > 1:
            issues.append({"severity": "warning", "issue": "Multiple H1 tags ({})".format(len(analysis.h1_tags))})

        if not analysis.canonical:
            issues.append({"severity": "info", "issue": "Missing canonical URL"})

        if analysis.word_count < 300:
            issues.append({"severity": "info", "issue": "Thin content ({} words)".format(analysis.word_count)})

        if analysis.images > 0 and analysis.images_with_alt < analysis.images:
            missing = analysis.images - analysis.images_with_alt
            issues.append({"severity": "warning", "issue": "{} images missing alt text".format(missing)})

        if len(analysis.internal_links) < 3:
            issues.append({"severity": "info", "issue": "Few internal links"})

        return issues

class IndexabilityChecker:
    """Check if page can be indexed."""

    NOINDEX_VALUES = ["noindex", "none"]

    @staticmethod
    def check(html: str, headers: dict = None, status: int = 200) -> dict:
        """Check indexability factors."""
        result = {
            "indexable": True,
            "issues": [],
        }

        if status != 200:
            result["indexable"] = False
            result["issues"].append("Non-200 status: {}".format(status))

        if headers:
            x_robots = headers.get("X-Robots-Tag", "").lower()
            if any(v in x_robots for v in IndexabilityChecker.NOINDEX_VALUES):
                result["indexable"] = False
                result["issues"].append("X-Robots-Tag: " + x_robots)

        robots_meta = HTMLParser.extract_robots_meta(html)
        if robots_meta:
            robots_lower = robots_meta.lower()
            if any(v in robots_lower for v in IndexabilityChecker.NOINDEX_VALUES):
                result["indexable"] = False
                result["issues"].append("Meta robots: " + robots_meta)

        canonical = HTMLParser.extract_canonical(html)
        if canonical and "noindex" in canonical.lower():
            result["indexable"] = False
            result["issues"].append("Canonical has noindex")

        return result
