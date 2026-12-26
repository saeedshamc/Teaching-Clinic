"""Multilingual SEO: hreflang, RTL, international SEO for Persian sites."""
from dataclasses import dataclass, field


@dataclass
class LanguageConfig:
    """Language configuration for a site."""
    code: str  # ISO 639-1 + ISO 3166-1 (e.g., en-US, fa-IR)
    name: str
    native_name: str
    direction: str = "ltr"  # ltr or rtl
    locale: str = None  # BCP 47 locale

    def to_dict(self) -> dict:
        return {
            "code": self.code,
            "name": self.name,
            "native_name": self.native_name,
            "direction": self.direction,
            "locale": self.locale or self.code,
        }


@dataclass
class HreflangEntry:
    """Hreflang alternate link."""
    lang: str  # Language code or 'x-default'
    url: str

    def to_html(self) -> str:
        return f'<link rel="alternate" hreflang="{self.lang}" href="{self.url}">'

    def to_dict(self) -> dict:
        return {"hreflang": self.lang, "href": self.url}


@dataclass
class MultilingualPage:
    """A page in multiple languages."""
    path: str  # Base path (e.g., /about)
    title: str
    description: str
    translations: dict = field(default_factory=dict)  # lang -> {title, description, url}

    def get_hreflang_links(self, base_url: str) -> list[HreflangEntry]:
        """Generate hreflang links for all translations."""
        links = []
        for lang, trans in self.translations.items():
            links.append(HreflangEntry(lang=lang, url=trans["url"]))
        # Add x-default
        if self.translations:
            default_lang = list(self.translations.keys())[0]
            links.append(HreflangEntry(lang="x-default", url=self.translations[default_lang]["url"]))
        return links

    def to_html_head(self, base_url: str) -> str:
        """Generate HTML head with hreflang links."""
        links = self.get_hreflang_links(base_url)
        return "\n".join(link.to_html() for link in links)


class RTLHelper:
    """RTL (Right-to-Left) support utilities."""

    RTL_LANGUAGES = {
        "ar", "fa", "he", "ur", "ps", "sd", "ug", "yi", "dv"
    }

    @staticmethod
    def is_rtl(lang_code: str) -> bool:
        """Check if language is RTL."""
        return lang_code.split("-")[0].lower() in RTLHelper.RTL_LANGUAGES

    @staticmethod
    def get_dir_attribute(lang_code: str) -> str:
        """Get dir attribute for language."""
        return "rtl" if RTLHelper.is_rtl(lang_code) else "ltr"

    @staticmethod
    def get_html_dir(lang_code: str) -> str:
        """Generate <html> tag with dir attribute."""
        direction = RTLHelper.get_dir_attribute(lang_code)
        return f'<html lang="{lang_code}" dir="{direction}">'

    @staticmethod
    def flip_css_property(property_name: str, value: str, rtl: bool = False) -> str:
        """Flip CSS property for RTL."""
        rtl_map = {
            "margin-left": "margin-right",
            "margin-right": "margin-left",
            "padding-left": "padding-right",
            "padding-right": "padding-left",
            "left": "right",
            "right": "left",
            "border-left": "border-right",
            "border-right": "border-left",
            "text-align": "text-align",
        }
        if rtl and property_name in rtl_map:
            new_prop = rtl_map[property_name]
            if property_name == "text-align":
                value = {"left": "right", "right": "left"}.get(value, value)
            return f"{new_prop}: {value}"
        return f"{property_name}: {value}"

    @staticmethod
    def generate_rtl_css_overrides() -> str:
        """Generate CSS overrides for RTL."""
        return """
/* RTL overrides */
[dir="rtl"] {
  direction: rtl;
  text-align: right;
}

[dir="rtl"] .icon-arrow-right {
  transform: scaleX(-1);
}

[dir="rtl"] .icon-arrow-left {
  transform: scaleX(-1);
}

[dir="rtl"] .float-left {
  float: right;
}

[dir="rtl"] .float-right {
  float: left;
}

[dir="rtl"] .ml-auto {
  margin-left: 0;
  margin-right: auto;
}

[dir="rtl"] .mr-auto {
  margin-right: 0;
  margin-left: auto;
}
"""


class HreflangGenerator:
    """Generate hreflang implementations."""

    @staticmethod
    def generate_hreflang_html(page: MultilingualPage) -> str:
        """Generate hreflang HTML for a page."""
        return page.to_html_head("")

    @staticmethod
    def generate_nextjs_hreflang_config() -> str:
        """Generate Next.js hreflang configuration."""
        return """// next.config.js
module.exports = {
  i18n: {
    locales: ['en', 'fa'],
    defaultLocale: 'en',
    localeDetection: true,
  },
};

// Usage in page:
<Link href="/about" locale="fa">درباره ما</Link>
<Link href="/about" locale="en">About Us</Link>"""

    @staticmethod
    def generate_nextjs_alternates() -> str:
        """Generate Next.js alternates metadata."""
        return """// metadata.ts
export const metadata = {
  alternates: {
    canonical: 'https://example.com/en/about',
    languages: {
      'en-US': 'https://example.com/en/about',
      'fa-IR': 'https://example.com/fa/about',
      'x-default': 'https://example.com/en/about',
    },
  },
};"""

    @staticmethod
    def generate_hreflang_sitemap(entries: list[dict]) -> str:
        """Generate sitemap with hreflang alternates."""
        xml_parts = [
            '<?xml version="1.0" encoding="UTF-8"?>',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
            '        xmlns:xhtml="http://www.w3.org/1999/xhtml">'
        ]
        for entry in entries:
            xml_parts.append("  <url>")
            xml_parts.append(f"    <loc>{entry['url']}</loc>")
            if entry.get("lastmod"):
                xml_parts.append(f"    <lastmod>{entry['lastmod']}</lastmod>")
            for alt in entry.get("alternates", []):
                xml_parts.append(f'    <xhtml:link rel="alternate" hreflang="{alt["lang"]}" href="{alt["url"]}"/>')
            xml_parts.append("  </url>")
        xml_parts.append("</urlset>")
        return "\n".join(xml_parts)


class PersianSEO:
    """Persian-specific SEO utilities."""

    @staticmethod
    def get_persian_keywords(base_keywords: list[str]) -> list[str]:
        """Generate Persian keyword variations."""
        variations = []
        for kw in base_keywords:
            variations.extend([
                kw,
                f"{kw} چیست",
                f"آموزش {kw}",
                f"{kw} به فارسی",
            ])
        return variations

    @staticmethod
    def normalize_persian_text(text: str) -> str:
        """Normalize Persian text for SEO."""
        # Remove tatweel (kashida)
        text = text.replace('\u0640', '')
        # Normalize Arabic yeh to Persian yeh
        text = text.replace('\u064A', '\u06CC')
        # Normalize Arabic kaf to Persian kaf
        text = text.replace('\u0643', '\u06A9')
        # Remove diacritics
        for char in ['\u064B', '\u064C', '\u064D', '\u064E', '\u064F', '\u0650', '\u0651', '\u0652']:
            text = text.replace(char, '')
        return text

    @staticmethod
    def generate_persian_meta(title: str, description: str,
                              keywords: list[str] = None) -> dict:
        """Generate Persian-optimized meta tags."""
        return {
            "title": title,
            "description": description,
            "keywords": keywords or [],
            "lang": "fa",
            "dir": "rtl",
            "og_locale": "fa_IR",
        }
