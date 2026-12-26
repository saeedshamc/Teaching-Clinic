import sys, os, json; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from schema import *

def test_article_schema():
    jsonld = SchemaBuilder.article(
        headline="Test Article",
        description="A test article",
        author="John Doe",
        date_published="2024-01-15",
        url="https://example.com/article"
    )
    data = json.loads(jsonld)
    assert data["@type"] == "Article"
    assert data["headline"] == "Test Article"
    assert data["author"]["name"] == "John Doe"

def test_product_schema():
    jsonld = SchemaBuilder.product(
        name="Test Product",
        description="A test product",
        price=29.99,
        currency="USD"
    )
    data = json.loads(jsonld)
    assert data["@type"] == "Product"
    assert data["offers"]["price"] == 29.99
    assert data["offers"]["priceCurrency"] == "USD"

def test_breadcrumb_schema():
    jsonld = SchemaBuilder.breadcrumb([
        ("Home", "https://example.com/"),
        ("Products", "https://example.com/products"),
        ("Item", "https://example.com/products/item1"),
    ])
    data = json.loads(jsonld)
    assert data["@type"] == "BreadcrumbList"
    assert len(data["itemListElement"]) == 3
    assert data["itemListElement"][0]["position"] == 1

def test_faq_schema():
    jsonld = SchemaBuilder.faq([
        ("What is this?", "This is a test."),
        ("How does it work?", "It works like this."),
    ])
    data = json.loads(jsonld)
    assert data["@type"] == "FAQPage"
    assert len(data["mainEntity"]) == 2
    assert data["mainEntity"][0]["@type"] == "Question"

def test_organization_schema():
    jsonld = SchemaBuilder.organization(
        name="Test Org",
        url="https://example.com",
        logo="https://example.com/logo.png",
        same_as=["https://twitter.com/test"]
    )
    data = json.loads(jsonld)
    assert data["@type"] == "Organization"
    assert data["name"] == "Test Org"
    assert data["sameAs"][0] == "https://twitter.com/test"

def test_validate_good_schema():
    jsonld = SchemaBuilder.article(
        headline="Test",
        description="Desc",
        author="Author",
        date_published="2024-01-15",
        url="https://example.com"
    )
    issues = SchemaValidator.validate(jsonld)
    critical = [i for i in issues if i["severity"] == "critical"]
    assert len(critical) == 0

def test_validate_missing_required():
    bad_json = json.dumps({"@context": "https://schema.org", "@type": "Article"})
    issues = SchemaValidator.validate(bad_json)
    assert any("headline" in i["issue"] for i in issues)

def test_validate_invalid_json():
    issues = SchemaValidator.validate("not json")
    assert any("Invalid JSON" in i["issue"] for i in issues)

def test_validate_product_offers():
    bad_json = json.dumps({
        "@context": "https://schema.org",
        "@type": "Product",
        "name": "Test",
        "offers": {"@type": "Offer"}
    })
    issues = SchemaValidator.validate(bad_json)
    assert any("price" in i["issue"] for i in issues)

def test_combine_schemas():
    article = SchemaBuilder.article("Title", "Desc", "Author", "2024-01-15", "https://example.com")
    org = SchemaBuilder.organization("Org", "https://example.com")
    combined = SchemaGraph.combine(article, org)
    data = json.loads(combined)
    assert "@graph" in data
    assert len(data["@graph"]) == 2

def test_extract_from_html():
    html = '''
    <html><head>
    <script type="application/ld+json">
    {"@context":"https://schema.org","@type":"Article","headline":"Test"}
    </script>
    <script type="application/ld+json">
    {"@context":"https://schema.org","@type":"Organization","name":"Org"}
    </script>
    </head></html>
    '''
    schemas = SchemaGraph.extract_from_html(html)
    assert len(schemas) == 2
    assert schemas[0]["@type"] == "Article"
