"""FAQPage, BreadcrumbList and advanced schema validation tools."""
import json
import re
from dataclasses import dataclass, field


@dataclass
class FAQItem:
    question: str
    answer: str
    accepted_answer_type: str = "Answer"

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
class FAQPageSchema:
    """FAQPage schema for Q&A content."""
    items: list[FAQItem]
    url: str = None
    date_modified: str = None
    in_language: str = None

    def to_dict(self) -> dict:
        result = {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [item.to_dict() for item in self.items],
        }
        if self.url:
            result["url"] = self.url
        if self.date_modified:
            result["dateModified"] = self.date_modified
        if self.in_language:
            result["inLanguage"] = self.in_language
        return result

    def to_jsonld(self) -> str:
        return json.dumps(self.to_dict(), indent=2, ensure_ascii=False)


@dataclass
class BreadcrumbItem:
    name: str
    url: str
    item_id: str = None

    def to_dict(self, position: int) -> dict:
        result = {
            "@type": "ListItem",
            "position": position,
            "name": self.name,
            "item": self.url,
        }
        if self.item_id:
            result["@id"] = self.item_id
        return result


@dataclass
class BreadcrumbListSchema:
    """BreadcrumbList for navigation trail."""
    items: list[BreadcrumbItem]
    url: str = None

    def to_dict(self) -> dict:
        result = {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [item.to_dict(i + 1) for i, item in enumerate(self.items)],
        }
        if self.url:
            result["url"] = self.url
        return result

    def to_jsonld(self) -> str:
        return json.dumps(self.to_dict(), indent=2, ensure_ascii=False)


@dataclass
class HowToStep:
    name: str
    text: str
    url: str = None
    image: str = None

    def to_dict(self, position: int) -> dict:
        result = {
            "@type": "HowToStep",
            "position": position,
            "name": self.name,
            "text": self.text,
        }
        if self.url:
            result["url"] = self.url
        if self.image:
            result["image"] = self.image
        return result


@dataclass
class HowToSchema:
    """HowTo schema for step-by-step instructions."""
    name: str
    description: str
    steps: list[HowToStep]
    total_time: str = None  # ISO 8601 duration e.g. "PT30M"
    estimated_cost: dict = None
    supply: list[str] = None
    tool: list[str] = None
    image: str = None
    url: str = None

    def to_dict(self) -> dict:
        result = {
            "@context": "https://schema.org",
            "@type": "HowTo",
            "name": self.name,
            "description": self.description,
            "step": [step.to_dict(i + 1) for i, step in enumerate(self.steps)],
        }
        if self.total_time:
            result["totalTime"] = self.total_time
        if self.estimated_cost:
            result["estimatedCost"] = self.estimated_cost
        if self.supply:
            result["supply"] = [{"@type": "HowToSupply", "name": s} for s in self.supply]
        if self.tool:
            result["tool"] = [{"@type": "HowToTool", "name": t} for t in self.tool]
        if self.image:
            result["image"] = self.image
        if self.url:
            result["url"] = self.url
        return result

    def to_jsonld(self) -> str:
        return json.dumps(self.to_dict(), indent=2, ensure_ascii=False)


@dataclass
class VideoObjectSchema:
    """VideoObject for video content."""
    name: str
    description: str
    thumbnail_url: str
    upload_date: str
    duration: str = None  # ISO 8601 e.g. "PT1M30S"
    content_url: str = None
    embed_url: str = None
    url: str = None
    width: int = None
    height: int = None
    expires: str = None
    publication: dict = None

    def to_dict(self) -> dict:
        result = {
            "@context": "https://schema.org",
            "@type": "VideoObject",
            "name": self.name,
            "description": self.description,
            "thumbnailUrl": self.thumbnail_url,
            "uploadDate": self.upload_date,
        }
        if self.duration:
            result["duration"] = self.duration
        if self.content_url:
            result["contentUrl"] = self.content_url
        if self.embed_url:
            result["embedUrl"] = self.embed_url
        if self.url:
            result["url"] = self.url
        if self.width:
            result["width"] = self.width
        if self.height:
            result["height"] = self.height
        if self.expires:
            result["expires"] = self.expires
        if self.publication:
            result["publication"] = self.publication
        return result

    def to_jsonld(self) -> str:
        return json.dumps(self.to_dict(), indent=2, ensure_ascii=False)


@dataclass
class EventSchema:
    """Event schema for events."""
    name: str
    start_date: str
    location: dict  # Place dict
    description: str = None
    end_date: str = None
    event_status: str = "EventScheduled"
    event_attendance_mode: str = "OfflineEventAttendanceMode"
    organizer: dict = None
    performer: list[dict] = None
    offers: dict = None
    image: str = None
    url: str = None
    typical_age_range: str = None

    def to_dict(self) -> dict:
        result = {
            "@context": "https://schema.org",
            "@type": "Event",
            "name": self.name,
            "startDate": self.start_date,
            "location": self.location,
        }
        if self.description:
            result["description"] = self.description
        if self.end_date:
            result["endDate"] = self.end_date
        if self.event_status:
            result["eventStatus"] = f"https://schema.org/{self.event_status}"
        if self.event_attendance_mode:
            result["eventAttendanceMode"] = f"https://schema.org/{self.event_attendance_mode}"
        if self.organizer:
            result["organizer"] = self.organizer
        if self.performer:
            result["performer"] = self.performer
        if self.offers:
            result["offers"] = self.offers
        if self.image:
            result["image"] = self.image
        if self.url:
            result["url"] = self.url
        if self.typical_age_range:
            result["typicalAgeRange"] = self.typical_age_range
        return result

    def to_jsonld(self) -> str:
        return json.dumps(self.to_dict(), indent=2, ensure_ascii=False)


class FAQValidator:
    """Validate FAQPage schema."""

    @staticmethod
    def validate(data: dict) -> list[dict]:
        issues = []
        if data.get("@type") != "FAQPage":
            issues.append({"severity": "critical", "field": "@type",
                           "issue": "Must be FAQPage"})
        entities = data.get("mainEntity", [])
        if not entities:
            issues.append({"severity": "critical", "field": "mainEntity",
                           "issue": "FAQPage missing mainEntity"})
            return issues
        for i, entity in enumerate(entities):
            if entity.get("@type") != "Question":
                issues.append({"severity": "critical", "field": f"mainEntity[{i}]",
                               "issue": "Must be Question type"})
            if not entity.get("name"):
                issues.append({"severity": "critical", "field": f"mainEntity[{i}].name",
                               "issue": "Question missing name"})
            answer = entity.get("acceptedAnswer", {})
            if not answer:
                issues.append({"severity": "critical", "field": f"mainEntity[{i}].acceptedAnswer",
                               "issue": "Question missing acceptedAnswer"})
            elif not answer.get("text"):
                issues.append({"severity": "critical", "field": f"mainEntity[{i}].acceptedAnswer.text",
                               "issue": "Answer missing text"})
        return issues


class BreadcrumbValidator:
    """Validate BreadcrumbList schema."""

    @staticmethod
    def validate(data: dict) -> list[dict]:
        issues = []
        if data.get("@type") != "BreadcrumbList":
            issues.append({"severity": "critical", "field": "@type",
                           "issue": "Must be BreadcrumbList"})
        items = data.get("itemListElement", [])
        if not items:
            issues.append({"severity": "critical", "field": "itemListElement",
                           "issue": "BreadcrumbList missing itemListElement"})
            return issues
        positions = []
        for i, item in enumerate(items):
            if item.get("@type") != "ListItem":
                issues.append({"severity": "critical", "field": f"itemListElement[{i}]",
                               "issue": "Must be ListItem type"})
            pos = item.get("position")
            if pos is None:
                issues.append({"severity": "critical", "field": f"itemListElement[{i}].position",
                               "issue": "Missing position"})
            else:
                positions.append(pos)
            if not item.get("name"):
                issues.append({"severity": "critical", "field": f"itemListElement[{i}].name",
                               "issue": "Missing name"})
            if not item.get("item"):
                issues.append({"severity": "warning", "field": f"itemListElement[{i}].item",
                               "issue": "Missing item URL — recommended"})
        # Check positions are consecutive starting from 1
        if positions:
            sorted_pos = sorted(positions)
            if sorted_pos != list(range(1, len(sorted_pos) + 1)):
                issues.append({"severity": "warning", "field": "positions",
                               "issue": f"Positions should be consecutive from 1, got {sorted_pos}"})
        return issues


class HowToValidator:
    """Validate HowTo schema."""

    @staticmethod
    def validate(data: dict) -> list[dict]:
        issues = []
        if data.get("@type") != "HowTo":
            issues.append({"severity": "critical", "field": "@type",
                           "issue": "Must be HowTo"})
        for field in ["name", "description", "step"]:
            if field not in data:
                issues.append({"severity": "critical", "field": field,
                               "issue": f"Missing required field: {field}"})
        steps = data.get("step", [])
        if steps:
            positions = []
            for i, step in enumerate(steps):
                if step.get("@type") != "HowToStep":
                    issues.append({"severity": "critical", "field": f"step[{i}]",
                                   "issue": "Must be HowToStep type"})
                pos = step.get("position")
                if pos:
                    positions.append(pos)
                if not step.get("text"):
                    issues.append({"severity": "warning", "field": f"step[{i}].text",
                                   "issue": "Step missing text"})
            if positions:
                sorted_pos = sorted(positions)
                if sorted_pos != list(range(1, len(sorted_pos) + 1)):
                    issues.append({"severity": "warning", "field": "step positions",
                                   "issue": "Step positions should be consecutive from 1"})
        return issues


class VideoObjectValidator:
    """Validate VideoObject schema."""

    GOOGLE_REQUIRED = ["name", "description", "thumbnailUrl", "uploadDate"]

    @staticmethod
    def validate(data: dict) -> list[dict]:
        issues = []
        if data.get("@type") != "VideoObject":
            issues.append({"severity": "critical", "field": "@type",
                           "issue": "Must be VideoObject"})
        for field in VideoObjectValidator.GOOGLE_REQUIRED:
            if field not in data:
                issues.append({"severity": "critical", "field": field,
                               "issue": f"Missing required field: {field}"})
        if "uploadDate" in data:
            try:
                # Check ISO 8601 format
                if not re.match(r'^\d{4}-\d{2}-\d{2}', data["uploadDate"]):
                    issues.append({"severity": "warning", "field": "uploadDate",
                                   "issue": "uploadDate should be ISO 8601 format"})
            except Exception:
                pass
        if "duration" in data:
            if not data["duration"].startswith("PT"):
                issues.append({"severity": "warning", "field": "duration",
                               "issue": "Duration should be ISO 8601 (e.g., PT1M30S)"})
        return issues


class EventValidator:
    """Validate Event schema."""

    GOOGLE_REQUIRED = ["name", "startDate", "location"]

    @staticmethod
    def validate(data: dict) -> list[dict]:
        issues = []
        if data.get("@type") != "Event":
            issues.append({"severity": "critical", "field": "@type",
                           "issue": "Must be Event"})
        for field in EventValidator.GOOGLE_REQUIRED:
            if field not in data:
                issues.append({"severity": "critical", "field": field,
                               "issue": f"Missing required field: {field}"})
        if "startDate" in data:
            if not re.match(r'^\d{4}-\d{2}-\d{2}', data["startDate"]):
                issues.append({"severity": "warning", "field": "startDate",
                               "issue": "startDate should be ISO 8601"})
        location = data.get("location", {})
        if isinstance(location, dict):
            if "@type" not in location:
                issues.append({"severity": "warning", "field": "location",
                               "issue": "Location should have @type (Place, VirtualLocation)"})
        return issues


class SchemaValidator:
    """Unified validator for all schema types."""

    VALIDATORS = {
        "FAQPage": FAQValidator.validate,
        "BreadcrumbList": BreadcrumbValidator.validate,
        "HowTo": HowToValidator.validate,
        "VideoObject": VideoObjectValidator.validate,
        "Event": EventValidator.validate,
    }

    @staticmethod
    def validate(data: dict) -> dict:
        schema_type = data.get("@type", "Unknown")
        validator = SchemaValidator.VALIDATORS.get(schema_type)
        if not validator:
            return {
                "schema_type": schema_type,
                "status": "unknown",
                "issues": [{"severity": "info", "issue": f"No validator for {schema_type}"}],
                "rich_result_eligible": False,
            }
        issues = validator(data)
        critical = [i for i in issues if i["severity"] == "critical"]
        warnings = [i for i in issues if i["severity"] == "warning"]
        status = "invalid" if critical else ("needs_improvement" if warnings else "valid")
        return {
            "schema_type": schema_type,
            "status": status,
            "issues": issues,
            "critical_count": len(critical),
            "warning_count": len(warnings),
            "rich_result_eligible": len(critical) == 0,
        }
