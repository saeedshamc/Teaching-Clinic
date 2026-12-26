"""JavaScript SEO: rendering, hydration, dynamic rendering, and crawlability."""
import re
from dataclasses import dataclass, field


@dataclass
class JSResource:
    """JavaScript resource information."""
    url: str
    type: str  # script, module, inline
    size: int = None
    is_async: bool = False
    is_defer: bool = False
    is_module: bool = False
    has_ssr_fallback: bool = False

    def to_dict(self) -> dict:
        return {
            "url": self.url,
            "type": self.type,
            "size": self.size,
            "is_async": self.is_async,
            "is_defer": self.is_defer,
            "is_module": self.is_module,
            "has_ssr_fallback": self.has_ssr_fallback,
        }


@dataclass
class HydrationIssue:
    """Hydration mismatch issue."""
    type: str  # mismatch, missing_content, hydration_error
    severity: str  # high, medium, low
    description: str
    element: str = None
    fix: str = None

    def to_dict(self) -> dict:
        return {
            "type": self.type,
            "severity": self.severity,
            "description": self.description,
            "element": self.element,
            "fix": self.fix,
        }


class JSSEOAnalyzer:
    """Analyze JavaScript SEO issues."""

    @staticmethod
    def analyze_html(html: str) -> dict:
        """Analyze HTML for JS SEO issues."""
        issues = []

        # Check for noscript fallback
        if "<noscript" not in html.lower():
            issues.append({
                "severity": "medium",
                "type": "no_noscript",
                "issue": "No <noscript> fallback for JS-disabled users",
                "fix": "Add <noscript> with basic content for crawlers"
            })

        # Check for content in HTML (not JS-rendered)
        body_content = re.search(r'<body[^>]*>(.*?)</body>', html, re.DOTALL | re.IGNORECASE)
        if body_content:
            body_text = re.sub(r'<[^>]+>', '', body_content.group(1)).strip()
            if len(body_text) < 100:
                issues.append({
                    "severity": "high",
                    "type": "empty_html",
                    "issue": "HTML body has minimal content — likely JS-rendered",
                    "fix": "Ensure content is in initial HTML or use SSR/SSG"
                })

        # Check for meta tags in HTML (not JS-injected)
        title_match = re.search(r'<title[^>]*>(.*?)</title>', html, re.IGNORECASE)
        if not title_match:
            issues.append({
                "severity": "high",
                "type": "no_title",
                "issue": "No <title> tag in HTML",
                "fix": "Add <title> in server-rendered HTML"
            })

        # Check for meta description
        desc_match = re.search(r'<meta[^>]+name=["\']description["\'][^>]+content=["\']([^"\']+)["\']', html, re.IGNORECASE)
        if not desc_match:
            issues.append({
                "severity": "medium",
                "type": "no_meta_description",
                "issue": "No meta description in HTML",
                "fix": "Add meta description in server-rendered HTML"
            })

        # Check for structured data in HTML
        if 'application/ld+json' not in html:
            issues.append({
                "severity": "low",
                "type": "no_structured_data",
                "issue": "No JSON-LD structured data",
                "fix": "Add structured data for rich results"
            })

        return {
            "total_issues": len(issues),
            "issues": issues,
            "has_content_in_html": len(body_text) >= 100 if body_content else False,
            "js_required": len(body_text) < 100 if body_content else True,
        }

    @staticmethod
    def check_hydration_mismatches(server_html: str, client_html: str) -> list[HydrationIssue]:
        """Check for hydration mismatches between server and client."""
        issues = []

        # Extract body content
        server_body = re.search(r'<body[^>]*>(.*?)</body>', server_html, re.DOTALL | re.IGNORECASE)
        client_body = re.search(r'<body[^>]*>(.*?)</body>', client_html, re.DOTALL | re.IGNORECASE)

        if not server_body or not client_body:
            issues.append(HydrationIssue(
                type="missing_content",
                severity="high",
                description="Missing body content in server or client HTML"
            ))
            return issues

        server_text = re.sub(r'<[^>]+>', '', server_body.group(1)).strip()
        client_text = re.sub(r'<[^>]+>', '', client_body.group(1)).strip()

        # Check for significant differences
        if len(server_text) > 50 and len(client_text) > 50:
            # Simple similarity check
            server_words = set(server_text.lower().split())
            client_words = set(client_text.lower().split())
            common = len(server_words & client_words)
            total = len(server_words | client_words)
            similarity = common / total if total > 0 else 0

            if similarity < 0.8:
                issues.append(HydrationIssue(
                    type="mismatch",
                    severity="medium",
                    description=f"Server/client content mismatch (similarity: {similarity:.0%})",
                    fix="Ensure server and client render same content"
                ))

        return issues

    @staticmethod
    def generate_dynamic_rendering_config() -> dict:
        """Generate dynamic rendering configuration for bots."""
        return {
            "description": "Serve prerendered HTML to bots, CSR to users",
            "user_agents": [
                "Googlebot", "Bingbot", "Slurp", "DuckDuckBot",
                "Baiduspider", "YandexBot", "facebookexternalhit",
                "Twitterbot", "LinkedInBot", "WhatsApp"
            ],
            "middleware": """
// Detect bots and serve prerendered version
const BOT_PATTERNS = /googlebot|bingbot|slurp|duckduckbot|baiduspider|yandexbot|facebookexternalhit|twitterbot|linkedinbot|whatsapp/i;

export function middleware(request) {
  const userAgent = request.headers.get('user-agent') || '';
  const isBot = BOT_PATTERNS.test(userAgent);
  
  if (isBot) {
    // Serve prerendered HTML
    return Response.rewrite(new URL('/prerendered' + request.nextUrl.pathname, request.url));
  }
  
  return Response.next();
}
""",
            "prerender_service": """
// Prerender service (e.g., using Puppeteer)
const puppeteer = require('puppeteer');

async function prerender(url) {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: 'networkidle0' });
  const html = await page.content();
  await browser.close();
  return html;
}
"""
        }

    @staticmethod
    def generate_prerender_middleware() -> str:
        """Generate prerender middleware code."""
        return """// middleware.js (Next.js)
import { NextResponse } from 'next/server';

const BOT_UA = /googlebot|bingbot|slurp|duckduckbot|baiduspider|yandexbot|facebookexternalhit|twitterbot|linkedinbot|whatsapp|telegrambot/i;

export function middleware(request) {
  const { pathname } = request.nextUrl;
  const userAgent = request.headers.get('user-agent') || '';
  
  // Skip static files
  if (pathname.startsWith('/_next/') || pathname.includes('.')) {
    return NextResponse.next();
  }
  
  // Check if bot
  if (BOT_UA.test(userAgent)) {
    const prerenderUrl = new URL(`/api/prerender?path=${pathname}`, request.url);
    return NextResponse.rewrite(prerenderUrl);
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: '/((?!_next/static|_next/image|favicon.ico).*)',
};
"""

    @staticmethod
    def check_js_seo_issues(html: str) -> list[dict]:
        """Check for JavaScript SEO issues."""
        issues = []

        # Check for client-side routing without SSR
        if 'window.location' in html and 'history.pushState' in html:
            issues.append({
                "severity": "medium",
                "type": "client_routing",
                "issue": "Client-side routing detected — may affect SEO",
                "fix": "Ensure routes are server-rendered or use dynamic rendering"
            })

        # Check for meta tags injected by JS
        if 'document.title' in html or 'document.querySelector' in html:
            if '<title>' not in html:
                issues.append({
                    "severity": "high",
                    "type": "js_title",
                    "issue": "Title may be set by JavaScript",
                    "fix": "Set title in server-rendered HTML"
                })

        # Check for content loaded via fetch/XHR
        if 'fetch(' in html or 'XMLHttpRequest' in html:
            issues.append({
                "severity": "medium",
                "type": "async_content",
                "issue": "Content may be loaded asynchronously",
                "fix": "Ensure critical content is in initial HTML"
            })

        return issues


class JSSHydration:
    """Hydration analysis and fixes."""

    @staticmethod
    def analyze_hydration_strategy(strategy: str) -> dict:
        """Analyze hydration strategy."""
        strategies = {
            "full": {
                "description": "Full hydration — entire page is interactive",
                "performance": "slow",
                "seo": "good",
                "use_case": "Content sites, blogs"
            },
            "partial": {
                "description": "Partial hydration — only interactive parts hydrate",
                "performance": "medium",
                "seo": "good",
                "use_case": "Mixed content sites"
            },
            "progressive": {
                "description": "Progressive hydration — hydrate on interaction",
                "performance": "fast",
                "seo": "good",
                "use_case": "Large pages, performance-critical"
            },
            "none": {
                "description": "No hydration — static HTML only",
                "performance": "fastest",
                "seo": "good",
                "use_case": "Pure content sites"
            }
        }
        return strategies.get(strategy, {"error": "Unknown strategy"})

    @staticmethod
    def generate_hydration_checklist() -> list[str]:
        """Generate hydration checklist."""
        return [
            "Ensure server and client render same content",
            "Avoid Date.now() or Math.random() in render",
            "Use useEffect for browser-only APIs",
            "Check for hydration mismatch warnings in console",
            "Test with JavaScript disabled",
            "Verify meta tags are in initial HTML",
            "Check structured data is in initial HTML",
            "Ensure critical content doesn't depend on JS",
        ]
