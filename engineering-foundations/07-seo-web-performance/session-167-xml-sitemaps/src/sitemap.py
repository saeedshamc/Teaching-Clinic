"""XML sitemap generation, parsing, and validation."""
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from urllib.parse import urlparse
from dataclasses import dataclass, field

NS = "http://www.sitemaps.org/schemas/sitemap/0.9"
IMAGE_NS = "http://www.google.com/schemas/sitemap-image/1.1"
NEWS_NS = "http://www.google.com/schemas/sitemap-news/0.9"

@dataclass
class SitemapURL:
    loc: str
    lastmod: str = None
    changefreq: str = None  # always, hourly, daily, weekly, monthly, yearly, never
    priority: float = None  # 0.0 to 1.0
    images: list[dict] = field(default_factory=list)  # [{"loc": "...", "title": "...", "caption": "..."}]

@dataclass
class SitemapIndexEntry:
    loc: str
    lastmod: str = None

class SitemapGenerator:
    """Generate XML sitemaps."""

    VALID_CHANGEFREQ = {"always", "hourly", "daily", "weekly", "monthly", "yearly", "never"}

    @staticmethod
    def _register_namespaces():
        ET.register_namespace("", NS)
        ET.register_namespace("image", IMAGE_NS)

    @staticmethod
    def generate(urls: list[SitemapURL], is_index: bool = False,
                 sitemap_entries: list[SitemapIndexEntry] = None) -> str:
        """Generate XML sitemap or sitemap index."""
        SitemapGenerator._register_namespaces()

        if is_index and sitemap_entries:
            # Sitemap index
            root = ET.Element(f"{{{NS}}}sitemapindex")
            for entry in sitemap_entries:
                sitemap = ET.SubElement(root, f"{{{NS}}}sitemap")
                loc = ET.SubElement(sitemap, f"{{{NS}}}loc")
                loc.text = entry.loc
                if entry.lastmod:
                    lastmod = ET.SubElement(sitemap, f"{{{NS}}}lastmod")
                    lastmod.text = entry.lastmod
        else:
            # URL sitemap
            root = ET.Element(f"{{{NS}}}urlset")
            for url in urls:
                url_elem = ET.SubElement(root, f"{{{NS}}}url")

                loc = ET.SubElement(url_elem, f"{{{NS}}}loc")
                loc.text = url.loc

                if url.lastmod:
                    lastmod = ET.SubElement(url_elem, f"{{{NS}}}lastmod")
                    lastmod.text = url.lastmod

                if url.changefreq:
                    changefreq = ET.SubElement(url_elem, f"{{{NS}}}changefreq")
                    changefreq.text = url.changefreq

                if url.priority is not None:
                    priority = ET.SubElement(url_elem, f"{{{NS}}}priority")
                    priority.text = str(url.priority)

                # Image extensions
                for img in url.images:
                    image = ET.SubElement(url_elem, f"{{{IMAGE_NS}}}image")
                    image_loc = ET.SubElement(image, f"{{{IMAGE_NS}}}loc")
                    image_loc.text = img["loc"]
                    if img.get("title"):
                        image_title = ET.SubElement(image, f"{{{IMAGE_NS}}}title")
                        image_title.text = img["title"]

        # Add XML declaration
        xml_str = ET.tostring(root, encoding="unicode")
        return '<?xml version="1.0" encoding="UTF-8"?>\n' + xml_str

    @staticmethod
    def generate_from_urls(urls: list[str], base_url: str = None,
                           default_changefreq: str = "weekly",
                           default_priority: float = 0.5) -> str:
        """Generate sitemap from simple URL list."""
        sitemap_urls = []
        today = datetime.now(timezone.utc).strftime("%Y-%m-%d")
        for url in urls:
            sitemap_urls.append(SitemapURL(
                loc=url,
                lastmod=today,
                changefreq=default_changefreq,
                priority=default_priority,
            ))
        return SitemapGenerator.generate(sitemap_urls)

class SitemapParser:
    """Parse XML sitemaps."""

    @staticmethod
    def parse(xml_content: str) -> dict:
        """Parse sitemap XML and return structured data."""
        root = ET.fromstring(xml_content)
        result = {"type": None, "entries": []}

        # Determine type
        if root.tag.endswith("urlset"):
            result["type"] = "urlset"
            for url_elem in root.findall(f"{{{NS}}}url"):
                entry = {}
                for child in url_elem:
                    tag = child.tag.split("}")[-1]  # Remove namespace
                    if tag == "loc":
                        entry["loc"] = child.text
                    elif tag == "lastmod":
                        entry["lastmod"] = child.text
                    elif tag == "changefreq":
                        entry["changefreq"] = child.text
                    elif tag == "priority":
                        entry["priority"] = float(child.text) if child.text else None
                # Extract images
                images = []
                for image in url_elem.findall(f"{{{IMAGE_NS}}}image"):
                    img = {}
                    for img_child in image:
                        img_tag = img_child.tag.split("}")[-1]
                        if img_tag == "loc":
                            img["loc"] = img_child.text
                        elif img_tag == "title":
                            img["title"] = img_child.text
                    if img.get("loc"):
                        images.append(img)
                if images:
                    entry["images"] = images
                result["entries"].append(entry)

        elif root.tag.endswith("sitemapindex"):
            result["type"] = "sitemapindex"
            for sitemap_elem in root.findall(f"{{{NS}}}sitemap"):
                entry = {}
                for child in sitemap_elem:
                    tag = child.tag.split("}")[-1]
                    if tag == "loc":
                        entry["loc"] = child.text
                    elif tag == "lastmod":
                        entry["lastmod"] = child.text
                result["entries"].append(entry)

        return result

class SitemapValidator:
    """Validate sitemap for SEO issues."""

    MAX_URLS_PER_SITEMAP = 50000
    MAX_SITEMAP_SIZE_MB = 50

    @staticmethod
    def validate(xml_content: str, base_url: str = None) -> list[dict]:
        """Validate sitemap and return issues."""
        issues = []

        try:
            parsed = SitemapParser.parse(xml_content)
        except ET.ParseError as e:
            return [{"severity": "critical", "issue": "Invalid XML: " + str(e)}]

        if parsed["type"] == "urlset":
            entries = parsed["entries"]

            # Check URL count
            if len(entries) > SitemapValidator.MAX_URLS_PER_SITEMAP:
                issues.append({
                    "severity": "warning",
                    "issue": "Too many URLs ({} > {})".format(len(entries), SitemapValidator.MAX_URLS_PER_SITEMAP)
                })

            # Check each URL
            seen_urls = set()
            for entry in entries:
                loc = entry.get("loc", "")

                # Check for duplicates
                if loc in seen_urls:
                    issues.append({"severity": "warning", "issue": "Duplicate URL: " + loc})
                seen_urls.add(loc)

                # Check URL format
                if not loc.startswith(("http://", "https://")):
                    issues.append({"severity": "critical", "issue": "Invalid URL (must be absolute): " + loc})

                # Check if matches base domain
                if base_url:
                    base_domain = urlparse(base_url).netloc
                    url_domain = urlparse(loc).netloc
                    if url_domain != base_domain:
                        issues.append({
                            "severity": "warning",
                            "issue": "URL domain mismatch: {} vs {}".format(url_domain, base_domain)
                        })

                # Check priority range
                priority = entry.get("priority")
                if priority is not None and (priority < 0 or priority > 1):
                    issues.append({"severity": "warning", "issue": "Priority out of range (0-1): " + loc})

                # Check changefreq validity
                changefreq = entry.get("changefreq")
                if changefreq and changefreq not in SitemapGenerator.VALID_CHANGEFREQ:
                    issues.append({"severity": "info", "issue": "Invalid changefreq: " + changefreq})

                # Check lastmod format
                lastmod = entry.get("lastmod")
                if lastmod:
                    try:
                        datetime.strptime(lastmod[:10], "%Y-%m-%d")
                    except ValueError:
                        issues.append({"severity": "warning", "issue": "Invalid lastmod format: " + lastmod})

            missing_lastmod = sum(1 for e in entries if not e.get("lastmod"))
            if missing_lastmod > len(entries) * 0.5:
                issues.append({
                    "severity": "info",
                    "issue": "Many URLs missing lastmod ({} / {})".format(missing_lastmod, len(entries))
                })

        elif parsed["type"] == "sitemapindex":
            for entry in parsed["entries"]:
                loc = entry.get("loc", "")
                if not loc.endswith(".xml"):
                    issues.append({"severity": "info", "issue": "Sitemap index entry not .xml: " + loc})

        return issues

class SitemapIndexManager:
    """Manage sitemap index for large sites."""

    URLS_PER_SITEMAP = 50000

    @staticmethod
    def create_index(sitemap_urls: list[str]) -> str:
        """Create sitemap index XML."""
        entries = [SitemapIndexEntry(loc=url) for url in sitemap_urls]
        return SitemapGenerator.generate([], is_index=True, sitemap_entries=entries)

    @staticmethod
    def split_urls(urls: list[str], urls_per_sitemap: int = None) -> list[list[str]]:
        """Split URLs into chunks for multiple sitemaps."""
        size = urls_per_sitemap or SitemapIndexManager.URLS_PER_SITEMAP
        return [urls[i:i + size] for i in range(0, len(urls), size)]

    @staticmethod
    def generate_sitemap_set(base_url: str, all_urls: list[str]) -> dict:
        """Generate complete sitemap set with index."""
        chunks = SitemapIndexManager.split_urls(all_urls)
        sitemap_urls = []
        sitemaps = {}

        for i, chunk in enumerate(chunks):
            sitemap_url = "{}/sitemap-{}.xml".format(base_url.rstrip("/"), i + 1)
            sitemap_urls.append(sitemap_url)
            sitemaps[sitemap_url] = SitemapGenerator.generate_from_urls(chunk)

        index_xml = SitemapIndexManager.create_index(sitemap_urls)

        return {
            "index": index_xml,
            "sitemaps": sitemaps,
            "total_urls": len(all_urls),
            "sitemap_count": len(chunks),
        }
