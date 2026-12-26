"""Organization, LocalBusiness and WebSite schema types.

Covers entity schema for Knowledge Graph signals:
- Organization (company-level entity)
- LocalBusiness (physical location)
- WebSite (site-level with SearchAction for sitelinks search box)
"""
import json
from dataclasses import dataclass, field


@dataclass
class ContactPoint:
    contact_type: str = "customer support"
    telephone: str = None
    email: str = None
    url: str = None
    available_language: list[str] = None
    area_served: str = None

    def to_dict(self) -> dict:
        result = {"@type": "ContactPoint"}
        if self.contact_type:
            result["contactType"] = self.contact_type
        if self.telephone:
            result["telephone"] = self.telephone
        if self.email:
            result["email"] = self.email
        if self.url:
            result["url"] = self.url
        if self.available_language:
            result["availableLanguage"] = self.available_language
        if self.area_served:
            result["areaServed"] = self.area_served
        return result


@dataclass
class PostalAddress:
    street_address: str
    address_locality: str
    address_region: str = None
    postal_code: str = None
    address_country: str = None

    def to_dict(self) -> dict:
        result = {
            "@type": "PostalAddress",
            "streetAddress": self.street_address,
            "addressLocality": self.address_locality,
        }
        if self.address_region:
            result["addressRegion"] = self.address_region
        if self.postal_code:
            result["postalCode"] = self.postal_code
        if self.address_country:
            result["addressCountry"] = self.address_country
        return result


@dataclass
class GeoCoordinates:
    latitude: float
    longitude: float

    def to_dict(self) -> dict:
        return {
            "@type": "GeoCoordinates",
            "latitude": self.latitude,
            "longitude": self.longitude,
        }


@dataclass
class ImageObject:
    url: str
    width: int = None
    height: int = None

    def to_dict(self) -> dict:
        result = {"@type": "ImageObject", "url": self.url}
        if self.width:
            result["width"] = self.width
        if self.height:
            result["height"] = self.height
        return result


@dataclass
class OrganizationSchema:
    """Organization entity for Knowledge Graph."""
    name: str
    url: str
    logo: ImageObject = None
    same_as: list[str] = None
    contact_point: ContactPoint = None
    founding_date: str = None
    founders: list[dict] = None
    description: str = None
    legal_name: str = None
    tax_id: str = None
    identifier: list[dict] = None
    knows_about: list[str] = None
    number_of_employees: dict = None
    slogan: str = None
    email: str = None
    telephone: str = None

    def to_dict(self) -> dict:
        result = {
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": self.name,
            "url": self.url,
        }
        if self.logo:
            result["logo"] = self.logo.to_dict()
        if self.same_as:
            result["sameAs"] = self.same_as
        if self.contact_point:
            result["contactPoint"] = self.contact_point.to_dict()
        if self.founding_date:
            result["foundingDate"] = self.founding_date
        if self.founders:
            result["founder"] = self.founders
        if self.description:
            result["description"] = self.description
        if self.legal_name:
            result["legalName"] = self.legal_name
        if self.tax_id:
            result["taxID"] = self.tax_id
        if self.identifier:
            result["identifier"] = self.identifier
        if self.knows_about:
            result["knowsAbout"] = self.knows_about
        if self.number_of_employees:
            result["numberOfEmployees"] = self.number_of_employees
        if self.slogan:
            result["slogan"] = self.slogan
        if self.email:
            result["email"] = self.email
        if self.telephone:
            result["telephone"] = self.telephone
        return result

    def to_jsonld(self) -> str:
        return json.dumps(self.to_dict(), indent=2, ensure_ascii=False)


@dataclass
class LocalBusinessSchema:
    """LocalBusiness for physical locations / local SEO."""
    name: str
    address: PostalAddress
    url: str = None
    telephone: str = None
    image: ImageObject = None
    logo: ImageObject = None
    opening_hours: list[str] = None
    geo: GeoCoordinates = None
    price_range: str = None
    same_as: list[str] = None
    contact_point: ContactPoint = None
    serves_cuisine: list[str] = None
    accepts_cards: bool = None
    payment_accepted: str = None
    aggregate_rating: dict = None
    has_map: str = None
    department: list[dict] = None
    parent_organization: dict = None
    currencies_accepted: str = None
    potential_action: list[dict] = None
    review: list[dict] = None

    def to_dict(self) -> dict:
        result = {
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": self.name,
            "address": self.address.to_dict(),
        }
        if self.url:
            result["url"] = self.url
        if self.telephone:
            result["telephone"] = self.telephone
        if self.image:
            result["image"] = self.image.to_dict()
        if self.logo:
            result["logo"] = self.logo.to_dict()
        if self.opening_hours:
            result["openingHours"] = self.opening_hours
        if self.geo:
            result["geo"] = self.geo.to_dict()
        if self.price_range:
            result["priceRange"] = self.price_range
        if self.same_as:
            result["sameAs"] = self.same_as
        if self.contact_point:
            result["contactPoint"] = self.contact_point.to_dict()
        if self.serves_cuisine:
            result["servesCuisine"] = self.serves_cuisine
        if self.accepts_cards is not None:
            result["acceptsCreditCards"] = self.accepts_cards
        if self.payment_accepted:
            result["paymentAccepted"] = self.payment_accepted
        if self.aggregate_rating:
            result["aggregateRating"] = self.aggregate_rating
        if self.has_map:
            result["hasMap"] = self.has_map
        if self.department:
            result["department"] = self.department
        if self.parent_organization:
            result["parentOrganization"] = self.parent_organization
        if self.currencies_accepted:
            result["currenciesAccepted"] = self.currencies_accepted
        if self.potential_action:
            result["potentialAction"] = self.potential_action
        if self.review:
            result["review"] = self.review
        return result

    def to_jsonld(self) -> str:
        return json.dumps(self.to_dict(), indent=2, ensure_ascii=False)


@dataclass
class SearchAction:
    """Sitelinks search box action."""
    target_url_template: str  # e.g. "https://example.com/search?q={search_term_string}"
    query_input: str = "required name=search_term_string"

    def to_dict(self) -> dict:
        return {
            "@type": "SearchAction",
            "target": {
                "@type": "EntryPoint",
                "urlTemplate": self.target_url_template,
            },
            "query-input": self.query_input,
        }


@dataclass
class WebSiteSchema:
    """WebSite schema — site-level entity, optional sitelinks search box."""
    name: str
    url: str
    alternate_name: list[str] = None
    description: str = None
    in_language: list[str] = None
    publisher: dict = None  # Organization dict
    search_action: SearchAction = None

    def to_dict(self) -> dict:
        result = {
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": self.name,
            "url": self.url,
        }
        if self.alternate_name:
            result["alternateName"] = self.alternate_name
        if self.description:
            result["description"] = self.description
        if self.in_language:
            result["inLanguage"] = self.in_language
        if self.publisher:
            result["publisher"] = self.publisher
        if self.search_action:
            result["potentialAction"] = self.search_action.to_dict()
        return result

    def to_jsonld(self) -> str:
        return json.dumps(self.to_dict(), indent=2, ensure_ascii=False)


@dataclass
class WebPageSchema:
    """WebPage schema for individual pages."""
    name: str
    url: str
    description: str = None
    date_published: str = None
    date_modified: str = None
    is_part_of: dict = None  # WebSite dict
    about: list[dict] = None
    breadcrumb: dict = None  # BreadcrumbList dict
    primary_image_of_page: dict = None
    speakable: dict = None
    in_language: str = None
    last_reviewed: str = None

    def to_dict(self) -> dict:
        result = {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": self.name,
            "url": self.url,
        }
        if self.description:
            result["description"] = self.description
        if self.date_published:
            result["datePublished"] = self.date_published
        if self.date_modified:
            result["dateModified"] = self.date_modified
        if self.is_part_of:
            result["isPartOf"] = self.is_part_of
        if self.about:
            result["about"] = self.about
        if self.breadcrumb:
            result["breadcrumb"] = self.breadcrumb
        if self.primary_image_of_page:
            result["primaryImageOfPage"] = self.primary_image_of_page
        if self.speakable:
            result["speakable"] = self.speakable
        if self.in_language:
            result["inLanguage"] = self.in_language
        if self.last_reviewed:
            result["lastReviewed"] = self.last_reviewed
        return result

    def to_jsonld(self) -> str:
        return json.dumps(self.to_dict(), indent=2, ensure_ascii=False)


@dataclass
class ProfilePageSchema:
    """ProfilePage for author/person pages."""
    name: str
    url: str
    main_entity: dict  # Person dict
    description: str = None
    date_created: str = None
    date_modified: str = None

    def to_dict(self) -> dict:
        result = {
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            "name": self.name,
            "url": self.url,
            "mainEntity": self.main_entity,
        }
        if self.description:
            result["description"] = self.description
        if self.date_created:
            result["dateCreated"] = self.date_created
        if self.date_modified:
            result["dateModified"] = self.date_modified
        return result

    def to_jsonld(self) -> str:
        return json.dumps(self.to_dict(), indent=2, ensure_ascii=False)


class EntityValidator:
    """Validate entity schemas for Google Knowledge Graph signals."""

    @staticmethod
    def validate_organization(data: dict) -> list[dict]:
        issues = []
        if data.get("@type") != "Organization":
            issues.append({"severity": "critical", "field": "@type",
                           "issue": "Must be Organization"})
        if not data.get("name"):
            issues.append({"severity": "critical", "field": "name",
                           "issue": "Organization missing name"})
        if not data.get("url"):
            issues.append({"severity": "critical", "field": "url",
                           "issue": "Organization missing url"})
        if not data.get("logo"):
            issues.append({"severity": "warning", "field": "logo",
                           "issue": "Organization missing logo — needed for Knowledge Panel"})
        same_as = data.get("sameAs", [])
        if len(same_as) < 3:
            issues.append({"severity": "info", "field": "sameAs",
                           "issue": f"Only {len(same_as)} sameAs links — add more social profiles"})
        return issues

    @staticmethod
    def validate_local_business(data: dict) -> list[dict]:
        issues = []
        required = ["name", "address", "telephone", "openingHours", "geo", "priceRange"]
        for field in required:
            if field not in data:
                issues.append({"severity": "warning", "field": field,
                               "issue": f"LocalBusiness missing recommended field: {field}"})
        if "address" in data:
            addr = data["address"]
            for f in ["streetAddress", "addressLocality", "addressCountry"]:
                if f not in addr:
                    issues.append({"severity": "critical", "field": f"address.{f}",
                                   "issue": f"Missing address field: {f}"})
        if "geo" in data:
            geo = data["geo"]
            if "latitude" not in geo or "longitude" not in geo:
                issues.append({"severity": "critical", "field": "geo",
                               "issue": "GeoCoordinates missing latitude/longitude"})
        return issues

    @staticmethod
    def validate_website(data: dict) -> list[dict]:
        issues = []
        if data.get("@type") != "WebSite":
            issues.append({"severity": "critical", "field": "@type",
                           "issue": "Must be WebSite"})
        if not data.get("name"):
            issues.append({"severity": "critical", "field": "name",
                           "issue": "WebSite missing name"})
        if not data.get("url"):
            issues.append({"severity": "critical", "field": "url",
                           "issue": "WebSite missing url"})
        return issues


class SchemaGraph:
    """Combine multiple schemas into a single @graph JSON-LD block."""

    @staticmethod
    def build(schemas: list[dict]) -> str:
        graph = {
            "@context": "https://schema.org",
            "@graph": []
        }
        for schema in schemas:
            data = schema.to_dict() if hasattr(schema, "to_dict") else schema
            data.pop("@context", None)  # context at graph level only
            graph["@graph"].append(data)
        return json.dumps(graph, indent=2, ensure_ascii=False)

    @staticmethod
    def validate_graph(graph_json: str) -> list[dict]:
        try:
            data = json.loads(graph_json)
        except json.JSONDecodeError as e:
            return [{"severity": "critical", "issue": f"Invalid JSON: {e}"}]

        issues = []
        if "@context" not in data:
            issues.append({"severity": "critical", "field": "@context",
                           "issue": "Missing @context"})
        graph = data.get("@graph", [])
        if not graph:
            issues.append({"severity": "warning", "field": "@graph",
                           "issue": "Empty @graph"})
        seen_ids = set()
        for i, node in enumerate(graph):
            if "@type" not in node:
                issues.append({"severity": "warning", "field": f"@graph[{i}]",
                               "issue": "Missing @type"})
            node_id = node.get("@id")
            if node_id:
                if node_id in seen_ids:
                    issues.append({"severity": "warning", "field": f"@graph[{i}]",
                                   "issue": f"Duplicate @id: {node_id}"})
                seen_ids.add(node_id)
        return issues
