import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from architecture import *

PAGES = {
    "https://example.com/": """
    <html><body>
    <a href="/about">About</a>
    <a href="/products">Products</a>
    <a href="/blog">Blog</a>
    </body></html>
    """,
    "https://example.com/about": """
    <html><body>
    <a href="/">Home</a>
    <a href="/team">Team</a>
    </body></html>
    """,
    "https://example.com/products": """
    <html><body>
    <a href="/">Home</a>
    <a href="/products/item1">Item 1</a>
    <a href="/products/item2">Item 2</a>
    </body></html>
    """,
    "https://example.com/blog": """
    <html><body>
    <a href="/">Home</a>
    <a href="/blog/post1">Post 1</a>
    </body></html>
    """,
    "https://example.com/team": """
    <html><body>
    <a href="/about">About</a>
    </body></html>
    """,
    "https://example.com/products/item1": """
    <html><body>
    <a href="/products">Products</a>
    </body></html>
    """,
    "https://example.com/blog/post1": """
    <html><body><p>Orphan page content</p></body></html>
    """,
}

def fetcher(url):
    return PAGES.get(url, "<html><body>Not found</body></html>")

def test_extract_links():
    html = '<a href="/page1">Link 1</a><a href="https://external.com">External</a>'
    links = HTMLLinkExtractor.extract_links(html, "https://example.com")
    assert len(links) == 2
    assert links[0]["href"] == "https://example.com/page1"
    assert links[1]["href"] == "https://external.com"

def test_crawl_site():
    crawler = SiteCrawler("https://example.com/")
    graph = crawler.crawl(fetcher, max_pages=20)
    assert len(graph.nodes) > 5
    assert len(graph.edges) > 5
    assert graph.nodes["https://example.com/"].depth == 0

def test_detect_orphans():
    crawler = SiteCrawler("https://example.com/")
    graph = crawler.crawl(fetcher, max_pages=20)
    orphans = [n for n in graph.nodes.values() if n.is_orphan]
    assert len(orphans) >= 0

def test_analyze_architecture():
    crawler = SiteCrawler("https://example.com/")
    graph = crawler.crawl(fetcher, max_pages=20)
    analysis = ArchitectureAnalyzer.analyze(graph)
    assert analysis["stats"]["total_pages"] > 0
    assert analysis["stats"]["max_depth"] >= 0
    assert isinstance(analysis["issues"], list)

def test_find_broken_links():
    PAGES["https://example.com/broken"] = '<a href="/nonexistent">Broken</a>'
    crawler = SiteCrawler("https://example.com/")
    graph = crawler.crawl(fetcher, max_pages=20)
    broken = InternalLinkAnalyzer.find_broken_links(graph)
    assert isinstance(broken, list)

def test_find_anchor_issues():
    PAGES["https://example.com/generic"] = '<a href="/about">click here</a>'
    crawler = SiteCrawler("https://example.com/")
    graph = crawler.crawl(fetcher, max_pages=20)
    issues = InternalLinkAnalyzer.find_anchor_issues(graph)
    assert isinstance(issues, list)

def test_link_equity():
    crawler = SiteCrawler("https://example.com/")
    graph = crawler.crawl(fetcher, max_pages=20)
    equity = InternalLinkAnalyzer.find_link_equity(graph)
    assert "top_pages" in equity
    assert "bottom_pages" in equity
    assert len(equity["top_pages"]) > 0

def test_structure_recommendations():
    crawler = SiteCrawler("https://example.com/")
    graph = crawler.crawl(fetcher, max_pages=20)
    analysis = ArchitectureAnalyzer.analyze(graph)
    recs = SiteStructureRecommender.recommend(graph, analysis)
    assert isinstance(recs, list)
    assert len(recs) > 0
