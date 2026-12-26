"""Site architecture analysis and internal linking tools."""
import re
from urllib.parse import urlparse, urljoin
from collections import defaultdict, deque
from dataclasses import dataclass, field

@dataclass
class PageNode:
    url: str
    title: str = None
    depth: int = 0  # Clicks from homepage
    inlinks: int = 0
    outlinks: int = 0
    is_orphan: bool = False

@dataclass
class LinkEdge:
    source: str
    target: str
    anchor_text: str = None

@dataclass
class SiteGraph:
    nodes: dict[str, PageNode] = field(default_factory=dict)
    edges: list[LinkEdge] = field(default_factory=list)
    base_url: str = None

class HTMLLinkExtractor:
    """Extract links from HTML."""

    @staticmethod
    def extract_links(html: str, base_url: str) -> list[dict]:
        """Extract all links with anchor text."""
        links = []
        # Match <a href="...">anchor</a>
        for match in re.finditer(
            r'<a[^>]+href=["\']([^"\']*)["\'][^>]*>(.*?)</a>',
            html, re.IGNORECASE | re.DOTALL
        ):
            href = match.group(1).strip()
            anchor = re.sub(r'<[^>]+>', '', match.group(2)).strip()
            if href and not href.startswith(("javascript:", "mailto:", "tel:", "#")):
                full_url = urljoin(base_url, href)
                links.append({"href": full_url, "anchor": anchor})
        return links

    @staticmethod
    def extract_canonical(html: str) -> str | None:
        match = re.search(
            r'<link[^>]+rel=["\']canonical["\'][^>]+href=["\']([^"\']*)["\']',
            html, re.IGNORECASE
        )
        return match.group(1) if match else None

class SiteCrawler:
    """Simulated site crawler for architecture analysis."""

    def __init__(self, base_url: str):
        self.base_url = base_url
        self.base_domain = urlparse(base_url).netloc
        self.visited = set()
        self.queue = deque([(base_url, 0)])
        self.graph = SiteGraph(base_url=base_url)

    def crawl(self, fetcher, max_pages: int = 100) -> SiteGraph:
        """Crawl site and build graph."""
        while self.queue and len(self.visited) < max_pages:
            url, depth = self.queue.popleft()
            if url in self.visited:
                continue
            self.visited.add(url)

            # Fetch page
            try:
                html = fetcher(url)
            except Exception:
                continue

            # Add node
            if url not in self.graph.nodes:
                self.graph.nodes[url] = PageNode(url=url, depth=depth)
            else:
                self.graph.nodes[url].depth = min(self.graph.nodes[url].depth, depth)

            # Extract links
            links = HTMLLinkExtractor.extract_links(html, url)
            canonical = HTMLLinkExtractor.extract_canonical(html)

            for link in links:
                target = link["href"]
                # Only internal links
                if urlparse(target).netloc != self.base_domain:
                    continue
                # Skip non-HTML
                if any(target.endswith(ext) for ext in [".pdf", ".jpg", ".png", ".css", ".js"]):
                    continue

                self.graph.edges.append(LinkEdge(
                    source=url,
                    target=target,
                    anchor_text=link["anchor"]
                ))

                # Add target node
                if target not in self.graph.nodes:
                    self.graph.nodes[target] = PageNode(url=target, depth=depth + 1)
                if target not in self.visited:
                    self.queue.append((target, depth + 1))

        # Calculate inlinks/outlinks
        for edge in self.graph.edges:
            if edge.target in self.graph.nodes:
                self.graph.nodes[edge.target].inlinks += 1
            if edge.source in self.graph.nodes:
                self.graph.nodes[edge.source].outlinks += 1

        # Detect orphans
        for node in self.graph.nodes.values():
            if node.url != self.base_url and node.inlinks == 0:
                node.is_orphan = True

        return self.graph

class ArchitectureAnalyzer:
    """Analyze site architecture."""

    @staticmethod
    def analyze(graph: SiteGraph) -> dict:
        """Analyze site graph for issues."""
        issues = []
        stats = {
            "total_pages": len(graph.nodes),
            "total_links": len(graph.edges),
            "max_depth": 0,
            "avg_depth": 0,
            "orphans": 0,
            "dead_ends": 0,
        }

        # Depth analysis
        depths = [n.depth for n in graph.nodes.values()]
        if depths:
            stats["max_depth"] = max(depths)
            stats["avg_depth"] = sum(depths) / len(depths)

        # Orphan pages
        orphans = [n for n in graph.nodes.values() if n.is_orphan]
        stats["orphans"] = len(orphans)
        if orphans:
            issues.append({
                "severity": "warning",
                "issue": "{} orphan pages (no internal links)".format(len(orphans)),
                "pages": [o.url for o in orphans[:5]]
            })

        # Dead ends (no outlinks)
        dead_ends = [n for n in graph.nodes.values() if n.outlinks == 0 and n.url != graph.base_url]
        stats["dead_ends"] = len(dead_ends)
        if dead_ends:
            issues.append({
                "severity": "info",
                "issue": "{} dead-end pages (no outgoing links)".format(len(dead_ends)),
                "pages": [d.url for d in dead_ends[:5]]
            })

        # Deep pages
        deep_pages = [n for n in graph.nodes.values() if n.depth > 3]
        if deep_pages:
            issues.append({
                "severity": "warning",
                "issue": "{} pages deeper than 3 clicks".format(len(deep_pages)),
                "pages": [d.url for d in deep_pages[:5]]
            })

        # Pages with too many outlinks
        high_outlink = [n for n in graph.nodes.values() if n.outlinks > 100]
        if high_outlink:
            issues.append({
                "severity": "info",
                "issue": "{} pages with >100 outgoing links".format(len(high_outlink)),
                "recommendation": "Consider paginating or categorizing links"
            })

        # Pages with too few inlinks
        low_inlink = [n for n in graph.nodes.values()
                      if n.inlinks < 2 and n.url != graph.base_url and not n.is_orphan]
        if low_inlink:
            issues.append({
                "severity": "info",
                "issue": "{} pages with <2 internal links".format(len(low_inlink)),
                "recommendation": "Add more internal links to important pages"
            })

        return {"stats": stats, "issues": issues}

class InternalLinkAnalyzer:
    """Analyze internal linking patterns."""

    @staticmethod
    def find_broken_links(graph: SiteGraph) -> list[str]:
        """Find links to pages not in graph."""
        broken = []
        for edge in graph.edges:
            if edge.target not in graph.nodes:
                broken.append({"source": edge.source, "target": edge.target})
        return broken

    @staticmethod
    def find_anchor_issues(graph: SiteGraph) -> list[dict]:
        """Find anchor text issues."""
        issues = []
        generic_anchors = ["click here", "read more", "learn more", "here", "link"]

        for edge in graph.edges:
            anchor = (edge.anchor_text or "").lower().strip()
            if anchor in generic_anchors:
                issues.append({
                    "source": edge.source,
                    "target": edge.target,
                    "anchor": edge.anchor_text,
                    "issue": "Generic anchor text",
                    "recommendation": "Use descriptive anchor text"
                })
            elif len(anchor) < 3:
                issues.append({
                    "source": edge.source,
                    "target": edge.target,
                    "anchor": edge.anchor_text,
                    "issue": "Too short anchor text",
                    "recommendation": "Use descriptive anchor text"
                })
        return issues

    @staticmethod
    def find_link_equity(graph: SiteGraph) -> dict:
        """Analyze link equity distribution."""
        sorted_pages = sorted(graph.nodes.values(), key=lambda n: n.inlinks, reverse=True)
        return {
            "top_pages": [
                {"url": p.url, "inlinks": p.inlinks, "depth": p.depth}
                for p in sorted_pages[:10]
            ],
            "bottom_pages": [
                {"url": p.url, "inlinks": p.inlinks, "depth": p.depth}
                for p in sorted_pages[-10:] if p.url != graph.base_url
            ]
        }

class SiteStructureRecommender:
    """Recommend site structure improvements."""

    @staticmethod
    def recommend(graph: SiteGraph, analysis: dict) -> list[dict]:
        """Generate structure recommendations."""
        recommendations = []
        stats = analysis["stats"]

        if stats["max_depth"] > 4:
            recommendations.append({
                "priority": "high",
                "issue": "Site too deep",
                "recommendation": "Flatten structure — reduce clicks to important pages",
                "action": "Add category/hub pages, improve navigation"
            })

        if stats["orphans"] > 0:
            recommendations.append({
                "priority": "high",
                "issue": "Orphan pages exist",
                "recommendation": "Add internal links to orphan pages",
                "action": "Link from related content or navigation"
            })

        if stats["total_pages"] > 50:
            recommendations.append({
                "priority": "medium",
                "issue": "Large site needs hub pages",
                "recommendation": "Create topic hub pages linking to related content",
                "action": "Add pillar pages for main topics"
            })

        recommendations.append({
            "priority": "low",
            "issue": "Breadcrumb navigation",
            "recommendation": "Add breadcrumb navigation for better UX and SEO",
            "action": "Implement BreadcrumbList structured data"
        })

        return recommendations
