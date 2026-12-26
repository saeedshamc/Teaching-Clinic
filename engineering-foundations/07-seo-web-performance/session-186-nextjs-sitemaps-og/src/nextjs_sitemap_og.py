"""Next.js dynamic sitemaps and OG image generation."""
from dataclasses import dataclass, field


@dataclass
class SitemapEntry:
    """A single sitemap entry."""
    url: str
    lastmod: str = None
    changefreq: str = None  # always, hourly, daily, weekly, monthly, yearly, never
    priority: float = None  # 0.0 to 1.0
    alternates: dict = None  # language alternates
    images: list[str] = None  # image URLs for image sitemap
    videos: list[dict] = None  # video entries

    def to_xml(self) -> str:
        xml = ["  <url>", f"    <loc>{self.url}</loc>"]
        if self.lastmod:
            xml.append(f"    <lastmod>{self.lastmod}</lastmod>")
        if self.changefreq:
            xml.append(f"    <changefreq>{self.changefreq}</changefreq>")
        if self.priority is not None:
            xml.append(f"    <priority>{self.priority}</priority>")
        if self.alternates:
            for lang, href in self.alternates.items():
                xml.append(f'    <xhtml:link rel="alternate" hreflang="{lang}" href="{href}"/>')
        if self.images:
            for img in self.images:
                xml.append(f"    <image:image><image:loc>{img}</image:loc></image:image>")
        if self.videos:
            for video in self.videos:
                xml.append(f'    <video:video><video:thumbnail_loc>{video.get("thumbnail", "")}</video:thumbnail_loc><video:title>{video.get("title", "")}</video:title><video:description>{video.get("description", "")}</video:description><video:content_loc>{video.get("content_loc", "")}</video:content_loc></video:video>')
        xml.append("  </url>")
        return "\n".join(xml)


@dataclass
class SitemapConfig:
    """Sitemap configuration."""
    base_url: str
    entries: list[SitemapEntry] = field(default_factory=list)
    max_urls: int = 50000  # Google limit
    namespace: str = "http://www.sitemaps.org/schemas/sitemap/0.9"

    def add_entry(self, url: str, **kwargs) -> None:
        """Add entry to sitemap."""
        entry = SitemapEntry(url=url, **kwargs)
        self.entries.append(entry)

    def to_xml(self) -> str:
        """Generate sitemap XML."""
        xml_parts = [
            '<?xml version="1.0" encoding="UTF-8"?>',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
            '        xmlns:xhtml="http://www.w3.org/1999/xhtml"',
            '        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"',
            '        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">'
        ]
        for entry in self.entries[:self.max_urls]:
            xml_parts.append(entry.to_xml())
        xml_parts.append("</urlset>")
        return "\n".join(xml_parts)

    def to_sitemap_index(self, sitemap_urls: list[str]) -> str:
        """Generate sitemap index XML."""
        xml_parts = [
            '<?xml version="1.0" encoding="UTF-8"?>',
            '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
        ]
        for url in sitemap_urls:
            xml_parts.append(f"  <sitemap><loc>{url}</loc></sitemap>")
        xml_parts.append("</sitemapindex>")
        return "\n".join(xml_parts)


@dataclass
class OGImageConfig:
    """OG image configuration."""
    title: str
    description: str = None
    site_name: str = None
    background_color: str = "#ffffff"
    text_color: str = "#000000"
    accent_color: str = "#3b82f6"
    logo_url: str = None
    width: int = 1200
    height: int = 630

    def to_nextjs_code(self) -> str:
        """Generate Next.js OG image route code."""
        return f"""// app/opengraph-image.tsx
import {{ ImageResponse }} from 'next/og';

export const runtime = 'edge';
export const alt = '{self.title}';
export const size = {{ width: {self.width}, height: {self.height} }};
export const contentType = 'image/png';

export default async function Image() {{
  return new ImageResponse(
    (
      <div style={{{{
        background: '{self.background_color}',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px',
      }}}}>
        {f'<div style={{{{ fontSize: 48, fontWeight: 700, color: "{self.text_color}", textAlign: "center" }}}}>{self.title}</div>' if self.title else ''}
        {f'<div style={{{{ fontSize: 24, color: "{self.accent_color}", marginTop: 20, textAlign: "center" }}}}>{self.description}</div>' if self.description else ''}
        {f'<div style={{{{ fontSize: 18, color: "#666", marginTop: 40 }}}}>{self.site_name}</div>' if self.site_name else ''}
      </div>
    ),
    {{ ...size }}
  );
}}"""


class OGImageGenerator:
    """Generate OG image configurations."""

    @staticmethod
    def generate_static_og_config(title: str, description: str,
                                  site_name: str = None,
                                  image_url: str = None) -> dict:
        """Generate static OG image metadata."""
        return {
            "openGraph": {
                "images": [{
                    "url": image_url or f"/og/{title.replace(' ', '-').lower()}.jpg",
                    "width": 1200,
                    "height": 630,
                    "alt": title,
                }]
            }
        }

    @staticmethod
    def generate_dynamic_og_route(title_param: str = "title",
                                  description_param: str = "description") -> str:
        """Generate dynamic OG image route."""
        return f"""// app/blog/[slug]/opengraph-image.tsx
import {{ ImageResponse }} from 'next/og';

export const runtime = 'edge';
export const alt = 'Blog post';
export const size = {{ width: 1200, height: 630 }};
export const contentType = 'image/png';

export default async function Image({{ params }}) {{
  const post = await getPost(params.slug);
  
  return new ImageResponse(
    (
      <div style={{{{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '60px',
      }}}}>
        <div style={{{{ fontSize: 24, color: 'rgba(255,255,255,0.8)', marginBottom: 20 }}}}>
          {{post.category}}
        </div>
        <div style={{{{ fontSize: 48, fontWeight: 700, color: 'white', textAlign: 'center', lineHeight: 1.2 }}}}>
          {{post.title}}
        </div>
        <div style={{{{ fontSize: 20, color: 'rgba(255,255,255,0.9)', marginTop: 30, textAlign: 'center' }}}}>
          {{post.excerpt}}
        </div>
      </div>
    ),
    {{ ...size }}
  );
}}"""

    @staticmethod
    def generate_twitter_image_config(image_url: str) -> dict:
        """Generate Twitter image config."""
        return {
            "twitter": {
                "card": "summary_large_image",
                "images": [image_url]
            }
        }


class SitemapGenerator:
    """Generate sitemaps for Next.js."""

    @staticmethod
    def generate_app_sitemap(posts: list[dict], base_url: str) -> str:
        """Generate app/sitemap.ts code."""
        return f"""// app/sitemap.ts
import {{ MetadataRoute }} from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {{
  const baseUrl = '{base_url}';
  
  // Static pages
  const staticPages = [
    {{ url: baseUrl, lastModified: new Date(), changeFrequency: 'daily', priority: 1 }},
    {{ url: `${{baseUrl}}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 }},
    {{ url: `${{baseUrl}}/contact`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 }},
  ];
  
  // Dynamic pages (blog posts)
  const posts = {posts};
  const postPages = posts.map(post => ({{
    url: `${{baseUrl}}/blog/${{post.slug}}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }}));
  
  return [...staticPages, ...postPages];
}}"""

    @staticmethod
    def generate_multiple_sitemaps(sections: list[dict]) -> dict:
        """Generate multiple sitemap files."""
        sitemaps = {}
        for section in sections:
            name = section["name"]
            urls = section["urls"]
            sitemaps[f"sitemap-{name}.ts"] = f"""// app/sitemap-{name}.ts
import {{ MetadataRoute }} from 'next';

export default function sitemap(): MetadataRoute.Sitemap {{
  const baseUrl = '{section.get('base_url', 'https://example.com')}';
  return {urls};
}}"""
        return sitemaps

    @staticmethod
    def generate_sitemap_index(sitemap_urls: list[str]) -> str:
        """Generate sitemap index."""
        return """// app/sitemap.ts
import {{ MetadataRoute }} from 'next';

export default function sitemap(): MetadataRoute.Sitemap {{
  return [
    {{ url: 'https://example.com/sitemap-pages.xml' }},
    {{ url: 'https://example.com/sitemap-posts.xml' }},
    {{ url: 'https://example.com/sitemap-products.xml' }},
  ];
}}"""


class MetadataFiles:
    """Generate Next.js metadata files."""

    @staticmethod
    def generate_robots_ts(base_url: str) -> str:
        """Generate app/robots.ts."""
        return f"""// app/robots.ts
import {{ MetadataRoute }} from 'next';

export default function robots(): MetadataRoute.Robots {{
  return {{
    rules: {{
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/api/', '/private/'],
    }},
    sitemap: '{base_url}/sitemap.xml',
  }};
}}"""

    @staticmethod
    def generate_manifest_ts() -> str:
        """Generate app/manifest.ts."""
        return """// app/manifest.ts
import {{ MetadataRoute }} from 'next';

export default function manifest(): MetadataRoute.Manifest {{
  return {{
    name: 'My App',
    short_name: 'MyApp',
    description: 'My app description',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#000000',
    icons: [
      {{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }},
      {{ src: '/icon-512.png', sizes: '512x512', type: 'image/png' }},
    ],
  }};
}}"""
