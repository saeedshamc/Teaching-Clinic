import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from pagination import *

def test_parse_page_number():
    assert PaginationParser.parse_page_number("https://example.com/products?page=3") == 3
    assert PaginationParser.parse_page_number("https://example.com/products") == 1
    assert PaginationParser.parse_page_number("https://example.com/products?page=abc") == 1

def test_build_page_url():
    url = PaginationParser.build_page_url("https://example.com/products", 3)
    assert "page=3" in url
    url2 = PaginationParser.build_page_url("https://example.com/products", 1)
    assert "page=" not in url2

def test_pagination_info():
    info = PaginationParser.get_pagination_info(
        "https://example.com/products?page=2", total_items=100, page_size=10
    )
    assert info.current_page == 2
    assert info.total_pages == 10
    assert info.has_next is True
    assert info.has_prev is True
    assert info.next_url is not None
    assert info.prev_url is not None

def test_pagination_first_page():
    info = PaginationParser.get_pagination_info(
        "https://example.com/products", total_items=50, page_size=10
    )
    assert info.current_page == 1
    assert info.has_prev is False
    assert info.has_next is True

def test_pagination_last_page():
    info = PaginationParser.get_pagination_info(
        "https://example.com/products?page=5", total_items=50, page_size=10
    )
    assert info.current_page == 5
    assert info.has_next is False
    assert info.has_prev is True

def test_pagination_seo_recommendations():
    info = PaginationParser.get_pagination_info(
        "https://example.com/products?page=2", total_items=100, page_size=10
    )
    rec = PaginationSEO.get_recommendations(info, "self_canonical")
    assert rec["canonical"] == "self"
    assert rec["rel_next_prev"] is True

def test_generate_rel_links():
    info = PaginationParser.get_pagination_info(
        "https://example.com/products?page=2", total_items=100, page_size=10
    )
    links = PaginationSEO.generate_rel_links(info)
    assert 'rel="prev"' in links
    assert 'rel="next"' in links

def test_facet_analysis():
    facets = [
        FacetInfo(name="category", values=["electronics", "clothing", "books"], is_indexable=True),
        FacetInfo(name="sort", values=["price_asc", "price_desc"], is_indexable=False),
        FacetInfo(name="price", values=["0-50", "50-100", "100+"], is_indexable=False),
    ]
    result = FacetedNavAnalyzer.analyze_facets(facets)
    assert result["total_facets"] == 3
    assert result["total_combinations"] > 0
    assert result["recommendation"] in ["noindex_filtered", "ok"]

def test_should_index_facet():
    assert not FacetedNavAnalyzer.should_index_facet("sort", "price_asc")
    assert FacetedNavAnalyzer.should_index_facet("category", "electronics", search_volume=500)
    assert not FacetedNavAnalyzer.should_index_facet("price", "0-50")

def test_pagination_validator():
    html = '''
    <html><head>
    <link rel="canonical" href="https://example.com/products?page=2">
    </head><body>
    <div class="pagination"><a href="/products?page=1">1</a></div>
    </body></html>
    '''
    issues = PaginationValidator.validate(html, "https://example.com/products?page=2")
    assert len(issues) > 0
