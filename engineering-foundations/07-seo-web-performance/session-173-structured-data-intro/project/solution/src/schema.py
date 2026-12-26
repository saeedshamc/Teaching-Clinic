"""Schema.org structured data: JSON-LD generation and validation."""
import json
from dataclasses import dataclass, field
from typing import Any

@dataclass
class SchemaOrg:
    """Base Schema.org type."""
    type: str = ""
    context: str = "https://schema.org"
    extra: dict = field(default_factory=dict)

    def to_dict(self) -> dict:
        result = {"@context": self.context, "@type": self.type}
        result.update(self.extra)
        return result

    def to_jsonld(self) -> str:
        return json.dumps(self.to_dict(), indent=2, ensure_ascii=False)

@dataclass
class Article(SchemaOrg):
    """Article schema."""
    headline: str = None
    description: str = None
    author: dict = None
    publisher: dict = None
    date_published: str = None
    date_modified: str = None
    image: str = None
    url: str = None

    def __post_init__(self):
        self.type = "Article"
        self.extra = {
            k: v for k, v in {
                "headline": self.headline,
                "description": self.description,
                "author": self.author,
                "publisher": self.publisher,
                "datePublished": self.date_published,
                "dateModified": self.date_modified,
                "image": self.image,
                "url": self.url,
            }.items() if v is not None
        }

@dataclass
class Product(SchemaOrg):
    """Product schema."""
    name: str = None
    description: str = None
    image: str = None
    sku: str = None
    brand: dict = None
    offers: dict = None
    aggregate_rating: dict = None

    def __post_init__(self):
        self.type = "Product"
        self.extra = {
            k: v for k, v in {
                "name": self.name,
                "description": self.description,
                "image": self.image,
                "sku": self.sku,
                "brand": self.brand,
                "offers": self.offers,
                "aggregateRating": self.aggregate_rating,
            }.items() if v is not None
        }

@dataclass
class Organization(SchemaOrg):
    """Organization schema."""
    name: str = None
    url: str = None
    logo: str = None
    same_as: list[str] = None
    contact_point: dict = None

    def __post_init__(self):
        self.type = "Organization"
        self.extra = {
            k: v for k, v in {
                "name": self.name,
                "url": self.url,
                "logo": self.logo,
                "sameAs": self.same_as,
                "contactPoint": self.contact_point,
            }.items() if v is not None
        }

@dataclass
class BreadcrumbList(SchemaOrg):
    """BreadcrumbList schema."""
    items: list[dict] = field(default_factory=list)

    def __post_init__(self):
        self.type = "BreadcrumbList"
        self.extra = {"itemListElement": self.items}

@dataclass
class FAQPage(SchemaOrg):
    """FAQPage schema."""
    questions: list[dict] = field(default_factory=list)

    def __post_init__(self):
        self.type = "FAQPage"
        self.extra = {"mainEntity": self.questions}

@dataclass
class LocalBusiness(SchemaOrg):
    """LocalBusiness schema."""
    name: str = None
    address: dict = None
    telephone: str = None
    opening_hours: str = None
    geo: dict = None
    price_range: str = None

    def __post_init__(self):
        self.type = "LocalBusiness"
        self.extra = {
            k: v for k, v in {
                "name": self.name,
                "address": self.address,
                "telephone": self.telephone,
                "openingHours": self.opening_hours,
                "geo": self.geo,
                "priceRange": self.price_range,
            }.items() if v is not None
        }

@dataclass
class WebSite(SchemaOrg):
    """WebSite schema with sitelinks searchbox."""
    name: str = None
    url: str = None
    potential_action: dict = None

    def __post_init__(self):
        self.type = "WebSite"
        self.extra = {
            k: v for k, v in {
                "name": self.name,
                "url": self.url,
                "potentialAction": self.potential_action,
            }.items() if v is not None
        }

class SchemaBuilder:
    """Build JSON-LD structured data."""

    @staticmethod
    def article(headline: str, description: str, author: str,
                date_published: str, url: str, **kwargs) -> str:
        """Build Article schema."""
        article = Article(
            headline=headline,
            description=description,
            author={"@type": "Person", "name": author},
            date_published=date_published,
            url=url,
            **kwargs
        )
        return article.to_jsonld()

    @staticmethod
    def product(name: str, description: str, price: float,
                currency: str = "USD", availability: str = "InStock",
                **kwargs) -> str:
        """Build Product schema with Offer."""
        product = Product(
            name=name,
            description=description,
            offers={
                "@type": "Offer",
                "price": price,
                "priceCurrency": currency,
                "availability": f"https://schema.org/{availability}",
            },
            **kwargs
        )
        return product.to_jsonld()

    @staticmethod
    def breadcrumb(items: list[tuple[str, str]]) -> str:
        """Build BreadcrumbList schema.

        items: [("Home", "https://example.com/"), ("Products", "https://example.com/products/")]
        """
        breadcrumb_items = []
        for i, (name, url) in enumerate(items):
            breadcrumb_items.append({
                "@type": "ListItem",
                "position": i + 1,
                "name": name,
                "item": url,
            })
        bc = BreadcrumbList(items=breadcrumb_items)
        return bc.to_jsonld()

    @staticmethod
    def faq(questions: list[tuple[str, str]]) -> str:
        """Build FAQPage schema.

        questions: [("What is X?", "X is..."), ("How does Y work?", "Y works by...")]
        """
        faq_items = []
        for question, answer in questions:
            faq_items.append({
                "@type": "Question",
                "name": question,
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": answer,
                }
            })
        faq = FAQPage(questions=faq_items)
        return faq.to_jsonld()

    @staticmethod
    def organization(name: str, url: str, logo: str = None,
                     same_as: list[str] = None) -> str:
        """Build Organization schema."""
        org = Organization(
            name=name,
            url=url,
            logo=logo,
            same_as=same_as,
        )
        return org.to_jsonld()

    @staticmethod
    def local_business(name: str, address: dict, telephone: str = None,
                       opening_hours: str = None, **kwargs) -> str:
        """Build LocalBusiness schema."""
        business = LocalBusiness(
            name=name,
            address=address,
            telephone=telephone,
            opening_hours=opening_hours,
            **kwargs
        )
        return business.to_jsonld()

    @staticmethod
    def website(name: str, url: str, search_url: str = None) -> str:
        """Build WebSite schema with optional search action."""
        potential_action = None
        if search_url:
            potential_action = {
                "@type": "SearchAction",
                "target": {
                    "@type": "EntryPoint",
                    "urlTemplate": search_url + "?q={search_term_string}"
                },
                "query-input": "required name=search_term_string"
            }
        site = WebSite(name=name, url=url, potential_action=potential_action)
        return site.to_jsonld()

class SchemaValidator:
    """Validate JSON-LD structured data."""

    REQUIRED_FIELDS = {
        "Article": ["headline", "author", "datePublished"],
        "Product": ["name", "offers"],
        "Organization": ["name", "url"],
        "BreadcrumbList": ["itemListElement"],
        "FAQPage": ["mainEntity"],
        "LocalBusiness": ["name", "address"],
        "WebSite": ["name", "url"],
    }

    RECOMMENDED_FIELDS = {
        "Article": ["image", "description", "dateModified"],
        "Product": ["description", "image", "sku", "brand", "aggregateRating"],
        "Organization": ["logo", "sameAs"],
        "LocalBusiness": ["telephone", "openingHours", "geo", "priceRange"],
    }

    @staticmethod
    def validate(jsonld_str: str) -> list[dict]:
        """Validate JSON-LD schema."""
        issues = []

        try:
            data = json.loads(jsonld_str)
        except json.JSONDecodeError as e:
            return [{"severity": "critical", "issue": "Invalid JSON: " + str(e)}]

        if "@context" not in data:
            issues.append({"severity": "critical", "issue": "Missing @context"})
        elif data["@context"] != "https://schema.org":
            issues.append({"severity": "warning", "issue": "Unexpected @context: " + str(data["@context"])})

        schema_type = data.get("@type")
        if not schema_type:
            issues.append({"severity": "critical", "issue": "Missing @type"})
            return issues

        required = SchemaValidator.REQUIRED_FIELDS.get(schema_type, [])
        for field in required:
            if field not in data:
                issues.append({"severity": "critical", "issue": "Missing required field: " + field})

        recommended = SchemaValidator.RECOMMENDED_FIELDS.get(schema_type, [])
        for field in recommended:
            if field not in data:
                issues.append({"severity": "info", "issue": "Missing recommended field: " + field})

        if schema_type == "Article":
            if "datePublished" in data:
                SchemaValidator._check_date(data["datePublished"], "datePublished", issues)
            if "author" in data and isinstance(data["author"], dict):
                if "@type" not in data["author"]:
                    issues.append({"severity": "warning", "issue": "Author missing @type"})

        elif schema_type == "Product":
            offers = data.get("offers", {})
            if isinstance(offers, dict):
                if "price" not in offers:
                    issues.append({"severity": "critical", "issue": "Product offers missing price"})
                if "priceCurrency" not in offers:
                    issues.append({"severity": "critical", "issue": "Product offers missing priceCurrency"})
                if "availability" not in offers:
                    issues.append({"severity": "warning", "issue": "Product offers missing availability"})

        elif schema_type == "BreadcrumbList":
            items = data.get("itemListElement", [])
            if not items:
                issues.append({"severity": "critical", "issue": "BreadcrumbList has no items"})
            else:
                for i, item in enumerate(items):
                    if item.get("position") != i + 1:
                        issues.append({"severity": "warning", "issue": "Breadcrumb position {} incorrect".format(i + 1)})
                        break

        elif schema_type == "FAQPage":
            questions = data.get("mainEntity", [])
            if not questions:
                issues.append({"severity": "critical", "issue": "FAQPage has no questions"})
            for q in questions:
                if q.get("@type") != "Question":
                    issues.append({"severity": "warning", "issue": "FAQ item not @type Question"})
                    break
                if "acceptedAnswer" not in q:
                    issues.append({"severity": "warning", "issue": "Question missing acceptedAnswer"})
                    break

        return issues

    @staticmethod
    def _check_date(date_str: str, field: str, issues: list):
        """Check if date is valid ISO 8601."""
        import re
        if not re.match(r'^\d{4}-\d{2}-\d{2}', date_str):
            issues.append({"severity": "warning", "issue": field + " not ISO 8601 format: " + date_str})

class SchemaGraph:
    """Manage multiple schema types on one page."""

    @staticmethod
    def combine(*schemas: str) -> str:
        """Combine multiple JSON-LD schemas into @graph."""
        graph_items = []
        for schema_str in schemas:
            try:
                data = json.loads(schema_str)
                if "@graph" in data:
                    graph_items.extend(data["@graph"])
                else:
                    graph_items.append(data)
            except json.JSONDecodeError:
                pass

        return json.dumps({
            "@context": "https://schema.org",
            "@graph": graph_items
        }, indent=2, ensure_ascii=False)

    @staticmethod
    def extract_from_html(html: str) -> list[dict]:
        """Extract all JSON-LD blocks from HTML."""
        import re
        schemas = []
        for match in re.finditer(
            r'<script[^>]+type=["\']application/ld\+json["\'][^>]*>(.*?)</script>',
            html, re.IGNORECASE | re.DOTALL
        ):
            try:
                data = json.loads(match.group(1).strip())
                schemas.append(data)
            except json.JSONDecodeError:
                pass
        return schemas
