"""Next.js Metadata API helpers for SEO."""
from dataclasses import dataclass, field


@dataclass
class OpenGraphData:
    """Open Graph metadata."""
    title: str
    description: str
    url: str
    site_name: str = None
    images: list[dict] = None
    type: str = "website"
    locale: str = "en_US"
    locale_alternate: list[str] = None

    def to_dict(self) -> dict:
        result = {
            "title": self.title,
            "description": self.description,
            "url": self.url,
            "type": self.type,
            "locale": self.locale,
        }
        if self.site_name:
            result["siteName"] = self.site_name
        if self.images:
            result["images"] = self.images
        if self.locale_alternate:
            result["locale:alternate"] = self.locale_alternate
        return result


@dataclass
class TwitterCardData:
    """Twitter Card metadata."""
    card: str = "summary_large_image"
    title: str = None
    description: str = None
    images: list[str] = None
    site: str = None
    creator: str = None

    def to_dict(self) -> dict:
        result = {"card": self.card}
        if self.title:
            result["title"] = self.title
        if self.description:
            result["description"] = self.description
        if self.images:
            result["images"] = self.images
        if self.site:
            result["site"] = self.site
        if self.creator:
            result["creator"] = self.creator
        return result


@dataclass
class MetadataConfig:
    """Next.js Metadata API configuration."""
    title: str
    description: str
    url: str
    site_name: str = None
    images: list[dict] = None
    type: str = "website"
    robots: str = None
    canonical: str = None
    alternates: dict = None
    open_graph: OpenGraphData = None
    twitter: TwitterCardData = None
    keywords: list[str] = None
    authors: list[dict] = None
    publisher: str = None
    category: str = None
    icons: dict = None
    manifest: str = None
    verification: dict = None

    def to_nextjs_metadata(self) -> dict:
        """Generate Next.js Metadata object."""
        metadata = {
            "title": self.title,
            "description": self.description,
        }

        if self.robots:
            metadata["robots"] = self.robots
        if self.canonical:
            metadata["alternates"] = {"canonical": self.canonical}
        if self.alternates:
            metadata["alternates"] = {**metadata.get("alternates", {}), **self.alternates}
        if self.keywords:
            metadata["keywords"] = self.keywords
        if self.authors:
            metadata["authors"] = self.authors
        if self.publisher:
            metadata["publisher"] = self.publisher
        if self.category:
            metadata["category"] = self.category
        if self.icons:
            metadata["icons"] = self.icons
        if self.manifest:
            metadata["manifest"] = self.manifest
        if self.verification:
            metadata["verification"] = self.verification

        if self.open_graph:
            metadata["openGraph"] = self.open_graph.to_dict()
        if self.twitter:
            metadata["twitter"] = self.twitter.to_dict()

        return metadata

    def to_dict(self) -> dict:
        return self.to_nextjs_metadata()


class MetadataGenerator:
    """Generate Next.js metadata configurations."""

    @staticmethod
    def generate_page_metadata(title: str, description: str, url: str,
                              image: str = None, type_: str = "website") -> MetadataConfig:
        """Generate metadata for a page."""
        images = [{"url": image, "width": 1200, "height": 630}] if image else None
        return MetadataConfig(
            title=title,
            description=description,
            url=url,
            type=type_,
            open_graph=OpenGraphData(
                title=title, description=description, url=url,
                images=images, type=type_
            ),
            twitter=TwitterCardData(
                title=title, description=description,
                images=[image] if image else None
            )
        )

    @staticmethod
    def generate_article_metadata(title: str, description: str, url: str,
                                  author: str, published_time: str,
                                  modified_time: str = None,
                                  image: str = None,
                                  section: str = None,
                                  tags: list[str] = None) -> MetadataConfig:
        """Generate metadata for an article/blog post."""
        images = [{"url": image, "width": 1200, "height": 630}] if image else None
        og = OpenGraphData(
            title=title, description=description, url=url,
            images=images, type="article"
        )
        twitter = TwitterCardData(
            title=title, description=description,
            images=[image] if image else None
        )

        # Article-specific metadata
        article_meta = {
            "publishedTime": published_time,
            "authors": [author],
        }
        if modified_time:
            article_meta["modifiedTime"] = modified_time
        if section:
            article_meta["section"] = section
        if tags:
            article_meta["tags"] = tags

        return MetadataConfig(
            title=title,
            description=description,
            url=url,
            type="article",
            open_graph=og,
            twitter=twitter,
            authors=[{"name": author}],
            category=section,
            keywords=tags,
        )

    @staticmethod
    def generate_product_metadata(name: str, description: str, url: str,
                                  price: str, currency: str = "USD",
                                  image: str = None,
                                  availability: str = "in stock",
                                  brand: str = None) -> MetadataConfig:
        """Generate metadata for a product page."""
        images = [{"url": image, "width": 1200, "height": 630}] if image else None
        og = OpenGraphData(
            title=name, description=description, url=url,
            images=images, type="product"
        )
        twitter = TwitterCardData(
            title=name, description=description,
            images=[image] if image else None
        )

        # Product-specific
        product_meta = {
            "price": price,
            "priceCurrency": currency,
            "availability": availability,
        }
        if brand:
            product_meta["brand"] = brand

        return MetadataConfig(
            title=name,
            description=description,
            url=url,
            type="product",
            open_graph=og,
            twitter=twitter,
        )

    @staticmethod
    def generate_robots_txt(rules: list[dict]) -> str:
        """Generate robots.txt content."""
        lines = []
        for rule in rules:
            if rule.get("user_agent"):
                lines.append(f"User-agent: {rule['user_agent']}")
            if rule.get("disallow"):
                for path in rule["disallow"]:
                    lines.append(f"Disallow: {path}")
            if rule.get("allow"):
                for path in rule["allow"]:
                    lines.append(f"Allow: {path}")
            if rule.get("sitemap"):
                lines.append(f"Sitemap: {rule['sitemap']}")
            lines.append("")
        return "\n".join(lines)

    @staticmethod
    def generate_sitemap_xml(urls: list[dict]) -> str:
        """Generate sitemap.xml content."""
        xml_parts = ['<?xml version="1.0" encoding="UTF-8"?>',
                     '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
        for url in urls:
            xml_parts.append("  <url>")
            xml_parts.append(f"    <loc>{url['loc']}</loc>")
            if url.get("lastmod"):
                xml_parts.append(f"    <lastmod>{url['lastmod']}</lastmod>")
            if url.get("changefreq"):
                xml_parts.append(f"    <changefreq>{url['changefreq']}</changefreq>")
            if url.get("priority"):
                xml_parts.append(f"    <priority>{url['priority']}</priority>")
            xml_parts.append("  </url>")
        xml_parts.append("</urlset>")
        return "\n".join(xml_parts)

    @staticmethod
    def generate_metadata_file(metadata: MetadataConfig) -> str:
        """Generate Next.js metadata export."""
        return f"""export const metadata = {metadata.to_nextjs_metadata()};

// For dynamic metadata:
export async function generateMetadata({{ params }}) {{
  // Fetch data based on params
  const data = await fetchData(params.slug);
  return {{
    title: data.title,
    description: data.description,
    openGraph: {{
      title: data.title,
      description: data.description,
      images: [data.image],
    }},
  }};
}}"""
