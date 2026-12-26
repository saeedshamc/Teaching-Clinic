"""Advanced Schema.org: Article and Product structured data."""
import json
from dataclasses import dataclass, field
from datetime import datetime

@dataclass
class Person:
    name: str
    url: str = None
    image: str = None
    job_title: str = None
    works_for: dict = None

    def to_dict(self) -> dict:
        result = {"@type": "Person", "name": self.name}
        if self.url:
            result["url"] = self.url
        if self.image:
            result["image"] = self.image
        if self.job_title:
            result["jobTitle"] = self.job_title
        if self.works_for:
            result["worksFor"] = self.works_for
        return result

@dataclass
class Organization:
    name: str
    url: str = None
    logo: str = None

    def to_dict(self) -> dict:
        result = {"@type": "Organization", "name": self.name}
        if self.url:
            result["url"] = self.url
        if self.logo:
            result["logo"] = self.logo
        return result

@dataclass
class ArticleSchema:
    """Complete Article schema with all fields."""
    headline: str
    description: str
    author: Person | Organization
    publisher: Organization
    date_published: str
    url: str
    date_modified: str = None
    image: str = None
    article_section: str = None
    keywords: list[str] = None
    word_count: int = None
    main_entity_of_page: str = None
    speakable: dict = None

    def to_dict(self) -> dict:
        result = {
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": self.headline,
            "description": self.description,
            "author": self.author.to_dict(),
            "publisher": self.publisher.to_dict(),
            "datePublished": self.date_published,
            "url": self.url,
        }
        if self.date_modified:
            result["dateModified"] = self.date_modified
        if self.image:
            result["image"] = self.image
        if self.article_section:
            result["articleSection"] = self.article_section
        if self.keywords:
            result["keywords"] = ", ".join(self.keywords)
        if self.word_count:
            result["wordCount"] = self.word_count
        if self.main_entity_of_page:
            result["mainEntityOfPage"] = {
                "@type": "WebPage",
                "@id": self.main_entity_of_page
            }
        if self.speakable:
            result["speakable"] = self.speakable
        return result

    def to_jsonld(self) -> str:
        return json.dumps(self.to_dict(), indent=2, ensure_ascii=False)

@dataclass
class Review:
    author: str
    review_rating: int  # 1-5
    review_body: str = None
    date_published: str = None

    def to_dict(self) -> dict:
        result = {
            "@type": "Review",
            "author": {"@type": "Person", "name": self.author},
            "reviewRating": {
                "@type": "Rating",
                "ratingValue": self.review_rating,
                "bestRating": 5,
                "worstRating": 1,
            }
        }
        if self.review_body:
            result["reviewBody"] = self.review_body
        if self.date_published:
            result["datePublished"] = self.date_published
        return result

@dataclass
class AggregateRating:
    rating_value: float
    review_count: int
    best_rating: int = 5
    worst_rating: int = 1

    def to_dict(self) -> dict:
        return {
            "@type": "AggregateRating",
            "ratingValue": self.rating_value,
            "reviewCount": self.review_count,
            "bestRating": self.best_rating,
            "worstRating": self.worst_rating,
        }

@dataclass
class Offer:
    price: float
    price_currency: str = "USD"
    availability: str = "InStock"
    price_valid_until: str = None
    item_condition: str = "NewCondition"
    url: str = None
    seller: dict = None

    def to_dict(self) -> dict:
        result = {
            "@type": "Offer",
            "price": self.price,
            "priceCurrency": self.price_currency,
            "availability": f"https://schema.org/{self.availability}",
            "itemCondition": f"https://schema.org/{self.item_condition}",
        }
        if self.price_valid_until:
            result["priceValidUntil"] = self.price_valid_until
        if self.url:
            result["url"] = self.url
        if self.seller:
            result["seller"] = self.seller
        return result

@dataclass
class ProductSchema:
    """Complete Product schema with offers, reviews, ratings."""
    name: str
    description: str
    url: str
    image: str = None
    sku: str = None
    brand: str = None
    category: str = None
    offers: Offer = None
    aggregate_rating: AggregateRating = None
    reviews: list[Review] = None
    material: str = None
    color: str = None
    size: str = None
    weight: str = None
    gtin: str = None
    mpn: str = None

    def to_dict(self) -> dict:
        result = {
            "@context": "https://schema.org",
            "@type": "Product",
            "name": self.name,
            "description": self.description,
            "url": self.url,
        }
        if self.image:
            result["image"] = self.image
        if self.sku:
            result["sku"] = self.sku
        if self.brand:
            result["brand"] = {"@type": "Brand", "name": self.brand}
        if self.category:
            result["category"] = self.category
        if self.offers:
            result["offers"] = self.offers.to_dict()
        if self.aggregate_rating:
            result["aggregateRating"] = self.aggregate_rating.to_dict()
        if self.reviews:
            result["review"] = [r.to_dict() for r in self.reviews]
        if self.material:
            result["material"] = self.material
        if self.color:
            result["color"] = self.color
        if self.size:
            result["size"] = self.size
        if self.weight:
            result["weight"] = self.weight
        if self.gtin:
            result["gtin"] = self.gtin
        if self.mpn:
            result["mpn"] = self.mpn
        return result

    def to_jsonld(self) -> str:
        return json.dumps(self.to_dict(), indent=2, ensure_ascii=False)

@dataclass
class BreadcrumbItem:
    name: str
    url: str

    def to_dict(self, position: int) -> dict:
        return {
            "@type": "ListItem",
            "position": position,
            "name": self.name,
            "item": self.url,
        }

@dataclass
class BreadcrumbSchema:
    items: list[BreadcrumbItem]

    def to_dict(self) -> dict:
        return {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [item.to_dict(i + 1) for i, item in enumerate(self.items)]
        }

    def to_jsonld(self) -> str:
        return json.dumps(self.to_dict(), indent=2, ensure_ascii=False)

@dataclass
class FAQItem:
    question: str
    answer: str

    def to_dict(self) -> dict:
        return {
            "@type": "Question",
            "name": self.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": self.answer,
            }
        }

@dataclass
class FAQSchema:
    items: list[FAQItem]

    def to_dict(self) -> dict:
        return {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [item.to_dict() for item in self.items]
        }

    def to_jsonld(self) -> str:
        return json.dumps(self.to_dict(), indent=2, ensure_ascii=False)

@dataclass
class LocalBusinessSchema:
    """LocalBusiness schema for local SEO."""
    name: str
    address: dict  # {"@type": "PostalAddress", "streetAddress": "...", ...}
    url: str = None
    telephone: str = None
    opening_hours: list[str] = None
    geo: dict = None
    price_range: str = None
    image: str = None
    same_as: list[str] = None
    aggregate_rating: AggregateRating = None
    accepts_cards: bool = None

    def to_dict(self) -> dict:
        result = {
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": self.name,
            "address": self.address,
        }
        if self.url:
            result["url"] = self.url
        if self.telephone:
            result["telephone"] = self.telephone
        if self.opening_hours:
            result["openingHours"] = self.opening_hours
        if self.geo:
            result["geo"] = self.geo
        if self.price_range:
            result["priceRange"] = self.price_range
        if self.image:
            result["image"] = self.image
        if self.same_as:
            result["sameAs"] = self.same_as
        if self.aggregate_rating:
            result["aggregateRating"] = self.aggregate_rating.to_dict()
        if self.accepts_cards is not None:
            result["paymentAccepted"] = "Credit Card" if self.accepts_cards else "Cash Only"
        return result

    def to_jsonld(self) -> str:
        return json.dumps(self.to_dict(), indent=2, ensure_ascii=False)

class ArticleValidator:
    """Validate Article schema for Google requirements."""

    GOOGLE_REQUIRED = ["headline", "image", "datePublished", "author"]
    GOOGLE_RECOMMENDED = ["dateModified", "publisher", "description"]

    @staticmethod
    def validate(data: dict) -> list[dict]:
        """Validate Article schema data."""
        issues = []

        # Required fields
        for field in ArticleValidator.GOOGLE_REQUIRED:
            if field not in data:
                issues.append({"severity": "critical", "field": field,
                               "issue": f"Missing required field: {field}"})

        # Recommended fields
        for field in ArticleValidator.GOOGLE_RECOMMENDED:
            if field not in data:
                issues.append({"severity": "info", "field": field,
                               "issue": f"Missing recommended field: {field}"})

        # Author validation
        author = data.get("author", {})
        if isinstance(author, dict):
            if author.get("@type") not in ["Person", "Organization"]:
                issues.append({"severity": "warning", "field": "author",
                               "issue": "Author should be Person or Organization"})
            if "name" not in author:
                issues.append({"severity": "critical", "field": "author",
                               "issue": "Author missing name"})

        # Publisher validation
        publisher = data.get("publisher", {})
        if isinstance(publisher, dict):
            if publisher.get("@type") != "Organization":
                issues.append({"severity": "warning", "field": "publisher",
                               "issue": "Publisher should be Organization"})
            if "logo" not in publisher:
                issues.append({"severity": "warning", "field": "publisher",
                               "issue": "Publisher missing logo"})

        # Date validation
        for date_field in ["datePublished", "dateModified"]:
            if date_field in data:
                try:
                    datetime.strptime(data[date_field][:10], "%Y-%m-%d")
                except (ValueError, TypeError):
                    issues.append({"severity": "warning", "field": date_field,
                                   "issue": f"Invalid date format: {data[date_field]}"})

        # Image validation
        if "image" in data:
            img = data["image"]
            if isinstance(img, str):
                if not img.startswith("http"):
                    issues.append({"severity": "warning", "field": "image",
                                   "issue": "Image should be absolute URL"})

        return issues

class ProductValidator:
    """Validate Product schema for Google requirements."""

    GOOGLE_REQUIRED = ["name", "image", "offers"]
    GOOGLE_RECOMMENDED = ["description", "sku", "brand", "aggregateRating", "review"]

    @staticmethod
    def validate(data: dict) -> list[dict]:
        """Validate Product schema data."""
        issues = []

        for field in ProductValidator.GOOGLE_REQUIRED:
            if field not in data:
                issues.append({"severity": "critical", "field": field,
                               "issue": f"Missing required field: {field}"})

        for field in ProductValidator.GOOGLE_RECOMMENDED:
            if field not in data:
                issues.append({"severity": "info", "field": field,
                               "issue": f"Missing recommended field: {field}"})

        # Offers validation
        offers = data.get("offers", {})
        if isinstance(offers, dict):
            for field in ["price", "priceCurrency", "availability"]:
                if field not in offers:
                    issues.append({"severity": "critical", "field": f"offers.{field}",
                                   "issue": f"Missing offer field: {field}"})
            if "price" in offers:
                try:
                    float(offers["price"])
                except (ValueError, TypeError):
                    issues.append({"severity": "warning", "field": "offers.price",
                                   "issue": "Price should be numeric"})

        # AggregateRating validation
        if "aggregateRating" in data:
            rating = data["aggregateRating"]
            if isinstance(rating, dict):
                if "ratingValue" not in rating:
                    issues.append({"severity": "critical", "field": "aggregateRating",
                                   "issue": "Missing ratingValue"})
                if "reviewCount" not in rating and "ratingCount" not in rating:
                    issues.append({"severity": "warning", "field": "aggregateRating",
                                   "issue": "Missing reviewCount or ratingCount"})

        return issues

class SchemaReport:
    """Generate validation report for schema data."""

    @staticmethod
    def generate(data: dict, schema_type: str) -> dict:
        """Generate comprehensive validation report."""
        if schema_type == "Article":
            issues = ArticleValidator.validate(data)
        elif schema_type == "Product":
            issues = ProductValidator.validate(data)
        else:
            issues = []

        critical = [i for i in issues if i["severity"] == "critical"]
        warnings = [i for i in issues if i["severity"] == "warning"]
        info = [i for i in issues if i["severity"] == "info"]

        if critical:
            status = "invalid"
        elif warnings:
            status = "needs_improvement"
        else:
            status = "valid"

        return {
            "schema_type": schema_type,
            "status": status,
            "critical_issues": critical,
            "warnings": warnings,
            "info": info,
            "total_issues": len(issues),
            "rich_result_eligible": len(critical) == 0,
        }
