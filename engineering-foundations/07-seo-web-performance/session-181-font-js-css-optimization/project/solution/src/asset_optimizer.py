"""Font, JavaScript and CSS optimization tools."""
import re
from dataclasses import dataclass, field


@dataclass
class FontInfo:
    """Font loading information."""
    family: str
    src: str
    format: str = None
    weight: int = None
    style: str = "normal"
    display: str = None  # font-display value
    preload: bool = False
    subset: bool = False

    def to_dict(self) -> dict:
        return {
            "family": self.family,
            "src": self.src,
            "format": self.format,
            "weight": self.weight,
            "style": self.style,
            "display": self.display,
            "preload": self.preload,
            "subset": self.subset,
        }


@dataclass
class ResourceInfo:
    """JavaScript or CSS resource."""
    url: str
    type: str  # script, stylesheet
    size: int = None
    load_time: float = None
    is_deferred: bool = False
    is_async: bool = False
    is_module: bool = False
    is_render_blocking: bool = True


class FontOptimizer:
    """Font loading optimization."""

    @staticmethod
    def analyze_font_face(css: str) -> FontInfo | None:
        """Extract @font-face information."""
        match = re.search(r'@font-face\s*{([^}]+)}', css, re.IGNORECASE)
        if not match:
            return None
        block = match.group(1)

        family_match = re.search(r'font-family:\s*["\']?([^"\';]+)["\']?', block)
        src_match = re.search(r'src:\s*url\(["\']?([^"\')]+)["\']?\)', block)
        display_match = re.search(r'font-display:\s*(\w+)', block)
        weight_match = re.search(r'font-weight:\s*(\d+)', block)
        style_match = re.search(r'font-style:\s*(\w+)', block)

        return FontInfo(
            family=family_match.group(1).strip() if family_match else "unknown",
            src=src_match.group(1) if src_match else "",
            format=src_match.group(1).split(".")[-1] if src_match else None,
            weight=int(weight_match.group(1)) if weight_match else None,
            style=style_match.group(1) if style_match else "normal",
            display=display_match.group(1) if display_match else None,
        )

    @staticmethod
    def check_font_issues(font: FontInfo) -> list[dict]:
        """Check font loading for issues."""
        issues = []

        if not font.display:
            issues.append({
                "severity": "high",
                "type": "no_font_display",
                "issue": f"Font '{font.family}' missing font-display",
                "fix": "Add font-display: swap to prevent FOIT",
                "code": f"@font-face {{ font-family: '{font.family}'; font-display: swap; ... }}"
            })
        elif font.display == "block":
            issues.append({
                "severity": "medium",
                "type": "block_display",
                "issue": f"Font '{font.family}' uses font-display: block",
                "fix": "Use font-display: swap for better perceived performance",
                "code": "font-display: swap;"
            })

        if not font.preload:
            issues.append({
                "severity": "medium",
                "type": "no_preload",
                "issue": f"Font '{font.family}' not preloaded",
                "fix": "Add <link rel='preload'> for critical fonts",
                "code": f"<link rel='preload' href='{font.src}' as='font' type='font/{font.format}' crossorigin>"
            })

        if not font.subset:
            issues.append({
                "severity": "low",
                "type": "no_subset",
                "issue": f"Font '{font.family}' not subsetted",
                "fix": "Subset fonts to reduce file size (unicode-range)",
                "code": "Use fonttools subset or Google Fonts unicode-range"
            })

        return issues

    @staticmethod
    def generate_font_face(font: FontInfo) -> str:
        """Generate optimized @font-face CSS."""
        parts = [
            f"font-family: '{font.family}';",
            f"src: url('{font.src}') format('{font.format}');",
        ]
        if font.weight:
            parts.append(f"font-weight: {font.weight};")
        if font.style != "normal":
            parts.append(f"font-style: {font.style};")
        parts.append("font-display: swap;")
        return "@font-face {\n  " + "\n  ".join(parts) + "\n}"


class JSOptimizer:
    """JavaScript optimization."""

    @staticmethod
    def analyze_script(tag: str) -> ResourceInfo:
        """Analyze a script tag."""
        src_match = re.search(r'src=["\']([^"\']+)["\']', tag)
        defer_match = re.search(r'\bdefer\b', tag)
        async_match = re.search(r'\basync\b', tag)
        type_match = re.search(r'type=["\']([^"\']+)["\']', tag)

        return ResourceInfo(
            url=src_match.group(1) if src_match else "inline",
            type="script",
            is_deferred=bool(defer_match),
            is_async=bool(async_match),
            is_module=type_match and "module" in type_match.group(1),
            is_render_blocking=not defer_match and not async_match,
        )

    @staticmethod
    def check_script_issues(script: ResourceInfo) -> list[dict]:
        """Check script loading for issues."""
        issues = []

        if script.is_render_blocking:
            issues.append({
                "severity": "high",
                "type": "render_blocking",
                "issue": f"Script '{script.url}' is render-blocking",
                "fix": "Add defer or async attribute",
                "code": f'<script src="{script.url}" defer></script>'
            })

        if script.is_async and not script.is_module:
            issues.append({
                "severity": "low",
                "type": "async_order",
                "issue": "async scripts may execute out of order",
                "fix": "Use defer for scripts that depend on order",
                "code": "Use defer instead of async for ordered execution"
            })

        return issues

    @staticmethod
    def generate_script_tag(url: str, defer: bool = True,
                           async_: bool = False, module: bool = False) -> str:
        """Generate optimized script tag."""
        attrs = [f'src="{url}"']
        if module:
            attrs.append('type="module"')
        if defer:
            attrs.append('defer')
        if async_:
            attrs.append('async')
        return f"<script {' '.join(attrs)}></script>"

    @staticmethod
    def suggest_code_splitting(bundle_size: int, routes: list[str]) -> dict:
        """Suggest code splitting strategy."""
        if bundle_size > 500000:  # 500KB
            return {
                "recommendation": "Split bundle into route-based chunks",
                "strategy": "dynamic import() for routes",
                "example": "const Component = lazy(() => import('./Component'));"
            }
        elif bundle_size > 200000:
            return {
                "recommendation": "Consider code splitting for large dependencies",
                "strategy": "Split vendor and app bundles",
                "example": "Split node_modules into separate chunk"
            }
        return {"recommendation": "Bundle size is acceptable"}


class CSSOptimizer:
    """CSS optimization."""

    @staticmethod
    def analyze_stylesheet(tag: str) -> ResourceInfo:
        """Analyze a stylesheet link tag."""
        href_match = re.search(r'href=["\']([^"\']+)["\']', tag)
        return ResourceInfo(
            url=href_match.group(1) if href_match else "inline",
            type="stylesheet",
            is_render_blocking=True,
        )

    @staticmethod
    def generate_critical_css_inline(css: str, max_size: int = 14000) -> str:
        """Generate inline critical CSS."""
        if len(css) <= max_size:
            return f'<style>{css}</style>'
        # Truncate for critical CSS
        truncated = css[:max_size]
        return f'<style>{truncated}</style>'

    @staticmethod
    def generate_deferred_css(url: str) -> str:
        """Generate non-render-blocking CSS."""
        return f'<link rel="preload" as="style" href="{url}" onload="this.onload=null;this.rel=\'stylesheet\'">'

    @staticmethod
    def check_css_issues(css: str) -> list[dict]:
        """Check CSS for optimization issues."""
        issues = []

        # Unused selectors (rough check)
        selectors = re.findall(r'([.#]?\w[\w-]*)\s*{', css)
        if len(selectors) > 100:
            issues.append({
                "severity": "low",
                "type": "large_css",
                "issue": f"CSS has {len(selectors)} selectors — may have unused styles",
                "fix": "Use PurgeCSS or UnCSS to remove unused styles"
            })

        # Missing minification indicators
        if re.search(r'\s{2,}', css):
            issues.append({
                "severity": "low",
                "type": "not_minified",
                "issue": "CSS may not be minified",
                "fix": "Minify CSS in production build"
            })

        # Render-blocking patterns
        if re.search(r'@import', css):
            issues.append({
                "severity": "medium",
                "type": "css_import",
                "issue": "CSS @import creates render-blocking requests",
                "fix": "Inline @import or use build tool to bundle"
            })

        return issues


class PerformanceOptimizer:
    """Unified performance optimization."""

    @staticmethod
    def analyze_page(html: str) -> dict:
        """Analyze page for performance issues."""
        issues = []

        # Font issues
        font_faces = re.findall(r'@font-face\s*{[^}]+}', html, re.IGNORECASE)
        for ff in font_faces:
            font = FontOptimizer.analyze_font_face(ff)
            if font:
                issues.extend(FontOptimizer.check_font_issues(font))

        # Script issues
        scripts = re.findall(r'<script[^>]*src=[^>]*>', html, re.IGNORECASE)
        for script_tag in scripts:
            script = JSOptimizer.analyze_script(script_tag)
            issues.extend(JSOptimizer.check_script_issues(script))

        # CSS issues
        stylesheets = re.findall(r'<link[^>]*rel=["\']stylesheet["\'][^>]*>', html, re.IGNORECASE)
        for css_tag in stylesheets:
            resource = CSSOptimizer.analyze_stylesheet(css_tag)
            issues.append({
                "severity": "high",
                "type": "render_blocking_css",
                "issue": f"Stylesheet '{resource.url}' is render-blocking",
                "fix": "Consider critical CSS inlining or deferred loading"
            })

        return {
            "total_issues": len(issues),
            "issues": issues,
            "high_priority": [i for i in issues if i["severity"] == "high"],
            "medium_priority": [i for i in issues if i["severity"] == "medium"],
            "low_priority": [i for i in issues if i["severity"] == "low"],
        }
