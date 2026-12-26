import sys, os, json; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from entity_schema import *

def test_organization_schema():
    org = OrganizationSchema(
        name="Tech Corp",
        url="https://techcorp.example.com",
        logo=ImageObject(url="https://techcorp.example.com/logo.png", width=200, height=60),
        same_as=[
            "https://twitter.com/techcorp",
            "https://linkedin.com/company/techcorp",
            "https://facebook.com/techcorp"
        ],
        founding_date="2015-03-15",
        description="A technology company",
        slogan="Innovation First"
    )
    data = org.to_dict()
    assert data["@type"] == "Organization"
    assert data["name"] == "Tech Corp"
    assert data["logo"]["@type"] == "ImageObject"
    assert len(data["sameAs"]) == 3
    assert data["foundingDate"] == "2015-03-15"

def test_organization_with_contact():
    cp = ContactPoint(
        contact_type="customer support",
        telephone="+1-555-1234",
        email="support@techcorp.example.com",
        available_language=["English", "Spanish"]
    )
    org = OrganizationSchema(
        name="Tech Corp", url="https://techcorp.example.com",
        contact_point=cp
    )
    data = org.to_dict()
    assert data["contactPoint"]["contactType"] == "customer support"
    assert data["contactPoint"]["availableLanguage"] == ["English", "Spanish"]

def test_local_business_schema():
    addr = PostalAddress(
        street_address="123 Main St",
        address_locality="Tehran",
        address_region="Tehran",
        postal_code="12345",
        address_country="IR"
    )
    geo = GeoCoordinates(latitude=35.6892, longitude=51.3890)
    lb = LocalBusinessSchema(
        name="Tech Store",
        address=addr,
        url="https://techstore.example.com",
        telephone="+98-21-12345678",
        geo=geo,
        opening_hours=["Mo-Fr 09:00-18:00"],
        price_range="$$",
        serves_cuisine=["Fast Food", "Pizza"],
        accepts_cards=True
    )
    data = lb.to_dict()
    assert data["@type"] == "LocalBusiness"
    assert data["address"]["addressLocality"] == "Tehran"
    assert data["geo"]["latitude"] == 35.6892
    assert data["openingHours"] == ["Mo-Fr 09:00-18:00"]
    assert data["servesCuisine"] == ["Fast Food", "Pizza"]
    assert data["acceptsCreditCards"] is True

def test_website_schema():
    ws = WebSiteSchema(
        name="Tech Blog",
        url="https://techblog.example.com",
        alternate_name=["TechBlog", "TB"],
        description="A technology blog",
        in_language=["en", "fa"]
    )
    data = ws.to_dict()
    assert data["@type"] == "WebSite"
    assert data["name"] == "Tech Blog"
    assert data["alternateName"] == ["TechBlog", "TB"]
    assert data["inLanguage"] == ["en", "fa"]

def test_website_with_search_action():
    sa = SearchAction(target_url_template="https://techblog.example.com/search?q={search_term_string}")
    ws = WebSiteSchema(
        name="Tech Blog", url="https://techblog.example.com",
        search_action=sa
    )
    data = ws.to_dict()
    assert "potentialAction" in data
    assert data["potentialAction"]["@type"] == "SearchAction"
    assert "search_term_string" in data["potentialAction"]["target"]["urlTemplate"]

def test_webpage_schema():
    wp = WebPageSchema(
        name="About Us",
        url="https://techcorp.example.com/about",
        description="About our company",
        date_published="2024-01-15",
        date_modified="2024-06-20",
        in_language="en"
    )
    data = wp.to_dict()
    assert data["@type"] == "WebPage"
    assert data["name"] == "About Us"
    assert data["datePublished"] == "2024-01-15"
    assert data["inLanguage"] == "en"

def test_profile_page_schema():
    person = {
        "@type": "Person",
        "name": "John Doe",
        "url": "https://techcorp.example.com/author/john"
    }
    pp = ProfilePageSchema(
        name="John Doe - Author",
        url="https://techcorp.example.com/author/john",
        main_entity=person
    )
    data = pp.to_dict()
    assert data["@type"] == "ProfilePage"
    assert data["mainEntity"]["@type"] == "Person"

def test_entity_validators():
    org = OrganizationSchema(name="Test", url="https://test.example.com")
    issues = EntityValidator.validate_organization(org.to_dict())
    # Missing logo and few sameAs links
    assert any(i["severity"] == "warning" for i in issues)
    assert any(i["severity"] == "info" for i in issues)

def test_schema_graph():
    org = OrganizationSchema(name="Org", url="https://org.example.com")
    ws = WebSiteSchema(name="Site", url="https://org.example.com")
    graph_json = SchemaGraph.build([org, ws])
    data = json.loads(graph_json)
    assert "@context" in data
    assert "@graph" in data
    assert len(data["@graph"]) == 2
    issues = SchemaGraph.validate_graph(graph_json)
    assert len(issues) == 0
