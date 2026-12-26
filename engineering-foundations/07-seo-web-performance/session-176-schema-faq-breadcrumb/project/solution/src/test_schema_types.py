import sys, os, json; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from schema_types import *

def test_faq_page_schema():
    items = [
        FAQItem("What is this?", "This is a test."),
        FAQItem("How does it work?", "It works well."),
        FAQItem("Is it free?", "Yes, completely free."),
    ]
    faq = FAQPageSchema(items, url="https://example.com/faq", date_modified="2024-06-01")
    data = faq.to_dict()
    assert data["@type"] == "FAQPage"
    assert len(data["mainEntity"]) == 3
    assert data["mainEntity"][0]["@type"] == "Question"
    assert data["mainEntity"][0]["acceptedAnswer"]["@type"] == "Answer"

def test_breadcrumb_list_schema():
    items = [
        BreadcrumbItem("Home", "https://example.com/"),
        BreadcrumbItem("Products", "https://example.com/products"),
        BreadcrumbItem("Category", "https://example.com/products/electronics"),
        BreadcrumbItem("Item", "https://example.com/products/electronics/phone"),
    ]
    bc = BreadcrumbListSchema(items, url="https://example.com/products/electronics/phone")
    data = bc.to_dict()
    assert data["@type"] == "BreadcrumbList"
    assert len(data["itemListElement"]) == 4
    assert data["itemListElement"][0]["position"] == 1
    assert data["itemListElement"][3]["position"] == 4

def test_how_to_schema():
    steps = [
        HowToStep("Prepare", "Gather all materials needed."),
        HowToStep("Install", "Run the installation script."),
        HowToStep("Configure", "Edit the config file."),
    ]
    howto = HowToSchema(
        name="How to Install Python",
        description="Step-by-step Python installation guide",
        steps=steps,
        total_time="PT30M",
        supply=["Computer", "Internet connection"],
        tool=["Terminal", "Python installer"]
    )
    data = howto.to_dict()
    assert data["@type"] == "HowTo"
    assert len(data["step"]) == 3
    assert data["step"][0]["@type"] == "HowToStep"
    assert data["totalTime"] == "PT30M"
    assert data["supply"][0]["@type"] == "HowToSupply"

def test_video_object_schema():
    video = VideoObjectSchema(
        name="Python Tutorial",
        description="Learn Python programming",
        thumbnail_url="https://example.com/thumb.jpg",
        upload_date="2024-01-15T10:00:00+00:00",
        duration="PT10M30S",
        content_url="https://example.com/video.mp4",
        embed_url="https://example.com/embed/123",
        width=1920,
        height=1080
    )
    data = video.to_dict()
    assert data["@type"] == "VideoObject"
    assert data["duration"] == "PT10M30S"
    assert data["width"] == 1920

def test_event_schema():
    location = {
        "@type": "Place",
        "name": "Convention Center",
        "address": {
            "@type": "PostalAddress",
            "addressLocality": "Tehran",
            "addressCountry": "IR"
        }
    }
    event = EventSchema(
        name="Tech Conference 2024",
        start_date="2024-09-15T09:00:00+03:30",
        end_date="2024-09-17T18:00:00+03:30",
        location=location,
        description="Annual technology conference",
        event_status="EventScheduled",
        event_attendance_mode="OfflineEventAttendanceMode",
        organizer={"@type": "Organization", "name": "Tech Events"}
    )
    data = event.to_dict()
    assert data["@type"] == "Event"
    assert data["startDate"] == "2024-09-15T09:00:00+03:30"
    assert data["location"]["@type"] == "Place"
    assert data["eventStatus"] == "https://schema.org/EventScheduled"

def test_faq_validator():
    faq = FAQPageSchema([FAQItem("Q1?", "A1"), FAQItem("Q2?", "A2")])
    issues = FAQValidator.validate(faq.to_dict())
    critical = [i for i in issues if i["severity"] == "critical"]
    assert len(critical) == 0

def test_breadcrumb_validator():
    bc = BreadcrumbListSchema([
        BreadcrumbItem("Home", "https://example.com/"),
        BreadcrumbItem("About", "https://example.com/about"),
    ])
    issues = BreadcrumbValidator.validate(bc.to_dict())
    critical = [i for i in issues if i["severity"] == "critical"]
    assert len(critical) == 0

def test_schema_validator_dispatch():
    faq = FAQPageSchema([FAQItem("Q?", "A")])
    result = SchemaValidator.validate(faq.to_dict())
    assert result["schema_type"] == "FAQPage"
    assert result["rich_result_eligible"] is True

def test_schema_validator_invalid():
    bad_faq = {"@type": "FAQPage", "mainEntity": []}
    result = SchemaValidator.validate(bad_faq)
    assert result["status"] == "invalid"
    assert result["rich_result_eligible"] is False
