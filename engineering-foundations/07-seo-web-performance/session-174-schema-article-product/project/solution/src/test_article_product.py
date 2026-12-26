import sys, os, json; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from article_product import *

def test_article_schema():
    author = Person(name="John Doe", url="https://example.com/author/john")
    publisher = Organization(name="Example.com", url="https://example.com", logo="https://example.com/logo.png")
    article = ArticleSchema(
        headline="Complete Python Guide",
        description="Learn Python from scratch",
        author=author,
        publisher=publisher,
        date_published="2024-01-15",
        url="https://example.com/python-guide",
        image="https://example.com/python-guide.jpg",
        article_section="Programming",
        keywords=["python", "programming", "tutorial"]
    )
    data = article.to_dict()
    assert data["@type"] == "Article"
    assert data["author"]["@type"] == "Person"
    assert data["publisher"]["@type"] == "Organization"
    assert data["articleSection"] == "Programming"

def test_product_schema():
    offer = Offer(price=29.99, price_currency="USD", availability="InStock")
    rating = AggregateRating(rating_value=4.5, review_count=128)
    review = Review(author="Alice", review_rating=5, review_body="Great product!")
    product = ProductSchema(
        name="Wireless Mouse",
        description="Ergonomic wireless mouse",
        url="https://example.com/mouse",
        image="https://example.com/mouse.jpg",
        sku="WM-001",
        brand="TechBrand",
        offers=offer,
        aggregate_rating=rating,
        reviews=[review]
    )
    data = product.to_dict()
    assert data["@type"] == "Product"
    assert data["offers"]["price"] == 29.99
    assert data["aggregateRating"]["ratingValue"] == 4.5
    assert len(data["review"]) == 1

def test_breadcrumb_schema():
    items = [
        BreadcrumbItem("Home", "https://example.com/"),
        BreadcrumbItem("Products", "https://example.com/products"),
        BreadcrumbItem("Mouse", "https://example.com/products/mouse"),
    ]
    bc = BreadcrumbSchema(items)
    data = bc.to_dict()
    assert data["@type"] == "BreadcrumbList"
    assert len(data["itemListElement"]) == 3
    assert data["itemListElement"][0]["position"] == 1

def test_faq_schema():
    items = [
        FAQItem("What is this?", "This is a test product."),
        FAQItem("How does it work?", "It works wirelessly."),
    ]
    faq = FAQSchema(items)
    data = faq.to_dict()
    assert data["@type"] == "FAQPage"
    assert len(data["mainEntity"]) == 2

def test_local_business():
    address = {
        "@type": "PostalAddress",
        "streetAddress": "123 Main St",
        "addressLocality": "Tehran",
        "addressRegion": "Tehran",
        "postalCode": "12345",
        "addressCountry": "IR"
    }
    geo = {"@type": "GeoCoordinates", "latitude": 35.6892, "longitude": 51.3890}
    business = LocalBusinessSchema(
        name="Tech Store",
        address=address,
        telephone="+98-21-12345678",
        opening_hours=["Mo-Fr 09:00-18:00", "Sa 10:00-14:00"],
        geo=geo,
        price_range="$$"
    )
    data = business.to_dict()
    assert data["@type"] == "LocalBusiness"
    assert data["address"]["addressLocality"] == "Tehran"
    assert len(data["openingHours"]) == 2

def test_article_validator():
    author = Person(name="John")
    publisher = Organization(name="Org", logo="https://example.com/logo.png")
    article = ArticleSchema(
        headline="Test", description="Desc", author=author,
        publisher=publisher, date_published="2024-01-15",
        url="https://example.com", image="https://example.com/img.jpg"
    )
    issues = ArticleValidator.validate(article.to_dict())
    critical = [i for i in issues if i["severity"] == "critical"]
    assert len(critical) == 0

def test_product_validator():
    offer = Offer(price=19.99)
    product = ProductSchema(
        name="Test", description="Desc", url="https://example.com",
        image="https://example.com/img.jpg", offers=offer
    )
    issues = ProductValidator.validate(product.to_dict())
    critical = [i for i in issues if i["severity"] == "critical"]
    assert len(critical) == 0

def test_schema_report():
    author = Person(name="Author")
    publisher = Organization(name="Pub", logo="https://example.com/logo.png")
    article = ArticleSchema(
        headline="Test", description="Desc", author=author,
        publisher=publisher, date_published="2024-01-15",
        url="https://example.com", image="https://example.com/img.jpg"
    )
    report = SchemaReport.generate(article.to_dict(), "Article")
    assert report["status"] in ["valid", "needs_improvement"]
    assert report["rich_result_eligible"] is True
