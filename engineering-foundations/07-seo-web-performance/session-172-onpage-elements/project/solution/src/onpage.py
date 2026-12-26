"""On-page SEO element analysis and optimization."""
import re
from dataclasses import dataclass, field
from urllib.parse import urlparse

@dataclass
class OnPageScore:
    url: str
    total_score: int = 0
    max_score: int = 100
    grade: str = "F"
    categories: dict = field(default_factory=dict)
    issues: list[dict] = field(default_factory=list)

@dataclass
class HeadingStructure:
    h1: list[str] = field(default_factory=list)
    h2: list[str] = field(default_factory=list)
    h3: list[str] = field(default_factory=list)
    h4: list[str] = field(default_factory=list)
    h5: list[str] = field(default_factory=list)
    h6: list[str] = field(default_factory=list)
    issues: list[str] = field(default_factory=list)

class OnPageAnalyzer:
    """Comprehensive on-page SEO analysis."""

    @staticmethod
    def analyze(html: str, url: str) -> OnPageScore:
        """Analyze page for on-page SEO."""
        score = OnPageScore(url=url)
        categories = {}

        # Title tag (15 points)
        title_score, title_issues = OnPageAnalyzer._check_title(html)
        categories["title"] = title_score
        score.issues.extend(title_issues)

        # Meta description (10 points)
        desc_score, desc_issues = OnPageAnalyzer._check_meta_description(html)
        categories["meta_description"] = desc_score
        score.issues.extend(desc_issues)

        # Heading structure (15 points)
        heading_score, heading_issues = OnPageAnalyzer._check_headings(html)
        categories["headings"] = heading_score
        score.issues.extend(heading_issues)

        # Content quality (20 points)
        content_score, content_issues = OnPageAnalyzer._check_content(html)
        categories["content"] = content_score
        score.issues.extend(content_issues)

        # Images (10 points)
        img_score, img_issues = OnPageAnalyzer._check_images(html)
        categories["images"] = img_score
        score.issues.extend(img_issues)

        # Links (10 points)
        link_score, link_issues = OnPageAnalyzer._check_links(html, url)
        categories["links"] = link_score
        score.issues.extend(link_issues)

        # Technical (10 points)
        tech_score, tech_issues = OnPageAnalyzer._check_technical(html)
        categories["technical"] = tech_score
        score.issues.extend(tech_issues)

        # Mobile/UX (10 points)
        ux_score, ux_issues = OnPageAnalyzer._check_ux(html)
        categories["ux"] = ux_score
        score.issues.extend(ux_issues)

        total = sum(categories.values())
        score.total_score = total
        score.categories = categories
        score.grade = OnPageAnalyzer._calculate_grade(total)

        return score

    @staticmethod
    def _check_title(html: str) -> tuple[int, list[dict]]:
        """Check title tag."""
        issues = []
        match = re.search(r'<title[^>]*>(.*?)</title>', html, re.IGNORECASE | re.DOTALL)
        if not match:
            return 0, [{"category": "title", "issue": "Missing title tag", "severity": "critical"}]

        title = match.group(1).strip()
        score = 15

        if len(title) < 30:
            score -= 5
            issues.append({"category": "title", "issue": "Title too short (<30 chars)", "severity": "warning"})
        elif len(title) > 60:
            score -= 3
            issues.append({"category": "title", "issue": "Title too long (>60 chars)", "severity": "warning"})

        # Check for keyword placement (first words)
        if len(title.split()) < 3:
            score -= 2
            issues.append({"category": "title", "issue": "Title has too few words", "severity": "info"})

        return max(0, score), issues

    @staticmethod
    def _check_meta_description(html: str) -> tuple[int, list[dict]]:
        """Check meta description."""
        issues = []
        match = re.search(
            r'<meta[^>]+name=["\']description["\'][^>]+content=["\']([^"\']*)["\']',
            html, re.IGNORECASE
        )
        if not match:
            # Try reversed attribute order
            match = re.search(
                r'<meta[^>]+content=["\']([^"\']*)["\'][^>]+name=["\']description["\']',
                html, re.IGNORECASE
            )
        if not match:
            return 0, [{"category": "meta_description", "issue": "Missing meta description", "severity": "warning"}]

        desc = match.group(1).strip()
        score = 10

        if len(desc) < 120:
            score -= 3
            issues.append({"category": "meta_description", "issue": "Description too short (<120 chars)", "severity": "warning"})
        elif len(desc) > 160:
            score -= 2
            issues.append({"category": "meta_description", "issue": "Description too long (>160 chars)", "severity": "info"})

        # Check for call-to-action
        cta_words = ["learn", "discover", "get", "find", "read", "download", "buy"]
        if not any(word in desc.lower() for word in cta_words):
            score -= 1
            issues.append({"category": "meta_description", "issue": "No call-to-action in description", "severity": "info"})

        return max(0, score), issues

    @staticmethod
    def _check_headings(html: str) -> tuple[int, list[dict]]:
        """Check heading structure."""
        issues = []
        score = 15

        # Extract headings
        headings = {}
        for level in range(1, 7):
            pattern = r'<h{}[^>]*>(.*?)</h{}>'.format(level, level)
            headings[level] = re.findall(pattern, html, re.IGNORECASE | re.DOTALL)

        h1_count = len(headings[1])

        # Check H1
        if h1_count == 0:
            score -= 8
            issues.append({"category": "headings", "issue": "Missing H1 tag", "severity": "critical"})
        elif h1_count > 1:
            score -= 5
            issues.append({"category": "headings", "issue": "Multiple H1 tags ({})".format(h1_count), "severity": "warning"})

        # Check heading hierarchy (no skipped levels)
        prev_level = 0
        for level in range(1, 7):
            count = len(headings[level])
            if count > 0:
                if prev_level > 0 and level > prev_level + 1:
                    score -= 2
                    issues.append({"category": "headings", "issue": "Skipped heading level (H{} → H{})".format(prev_level, level), "severity": "warning"})
                prev_level = level

        # Check heading length
        for level in range(1, 4):
            for h in headings[level]:
                text = re.sub(r'<[^>]+>', '', h).strip()
                if len(text) > 70:
                    score -= 1
                    issues.append({"category": "headings", "issue": "Heading too long: {}...".format(text[:30]), "severity": "info"})
                    break

        return max(0, score), issues

    @staticmethod
    def _check_content(html: str) -> tuple[int, list[dict]]:
        """Check content quality."""
        issues = []
        score = 20

        # Extract text content
        text = re.sub(r'<script[^>]*>.*?</script>', '', html, flags=re.DOTALL | re.IGNORECASE)
        text = re.sub(r'<style[^>]*>.*?</style>', '', text, flags=re.DOTALL | re.IGNORECASE)
        text = re.sub(r'<[^>]+>', ' ', text)
        text = re.sub(r'\s+', ' ', text).strip()
        words = text.split()
        word_count = len(words)

        # Check word count
        if word_count < 300:
            score -= 10
            issues.append({"category": "content", "issue": "Thin content ({} words)".format(word_count), "severity": "warning"})
        elif word_count > 2000:
            score -= 2
            issues.append({"category": "content", "issue": "Very long content ({} words)".format(word_count), "severity": "info"})

        # Check paragraph length
        paragraphs = re.findall(r'<p[^>]*>(.*?)</p>', html, re.IGNORECASE | re.DOTALL)
        long_paragraphs = 0
        for p in paragraphs:
            p_text = re.sub(r'<[^>]+>', '', p).strip()
            p_words = len(p_text.split())
            if p_words > 150:
                long_paragraphs += 1
        if long_paragraphs > 3:
            score -= 2
            issues.append({"category": "content", "issue": "{} long paragraphs (>150 words)".format(long_paragraphs), "severity": "info"})

        has_lists = bool(re.search(r'<(ul|ol)[^>]*>', html, re.IGNORECASE))
        if not has_lists and word_count > 500:
            score -= 2
            issues.append({"category": "content", "issue": "No lists in long content", "severity": "info"})

        has_emphasis = bool(re.search(r'<(strong|b|em|i)[^>]*>', html, re.IGNORECASE))
        if not has_emphasis:
            score -= 1
            issues.append({"category": "content", "issue": "No text emphasis (bold/italic)", "severity": "info"})

        return max(0, score), issues

    @staticmethod
    def _check_images(html: str) -> tuple[int, list[dict]]:
        """Check image optimization."""
        issues = []
        score = 10

        imgs = re.findall(r'<img[^>]*>', html, re.IGNORECASE)
        if not imgs:
            return score, issues

        missing_alt = 0
        missing_lazy = 0

        for img in imgs:
            if not re.search(r'alt=["\'][^"\']*["\']', img, re.IGNORECASE):
                missing_alt += 1
            if 'loading="lazy"' not in img and "loading='lazy'" not in img:
                missing_lazy += 1

        if missing_alt > 0:
            score -= min(5, missing_alt * 2)
            issues.append({"category": "images", "issue": "{} images missing alt text".format(missing_alt), "severity": "warning"})

        if missing_lazy > len(imgs) // 2:
            score -= 2
            issues.append({"category": "images", "issue": "Many images not lazy-loaded", "severity": "info"})

        has_webp = '.webp' in html.lower()
        if not has_webp:
            score -= 1
            issues.append({"category": "images", "issue": "No WebP images detected", "severity": "info"})

        return max(0, score), issues

    @staticmethod
    def _check_links(html: str, url: str) -> tuple[int, list[dict]]:
        """Check internal/external links."""
        issues = []
        score = 10

        links = re.findall(r'<a[^>]+href=["\']([^"\']*)["\']', html, re.IGNORECASE)
        internal = 0
        external = 0

        base_domain = urlparse(url).netloc
        for href in links:
            if href.startswith(("javascript:", "mailto:", "tel:", "#")):
                continue
            parsed = urlparse(href)
            if parsed.netloc == base_domain or not parsed.netloc:
                internal += 1
            else:
                external += 1

        if internal < 3:
            score -= 3
            issues.append({"category": "links", "issue": "Few internal links ({})".format(internal), "severity": "warning"})

        if external > 20:
            score -= 1
            issues.append({"category": "links", "issue": "Many external links ({})".format(external), "severity": "info"})

        nofollow_internal = len(re.findall(
            r'<a[^>]+href=["\'][^"\']*["\'][^>]*rel=["\'][^"\']*nofollow', html, re.IGNORECASE
        ))
        if nofollow_internal > 0:
            score -= 2
            issues.append({"category": "links", "issue": "Internal links with nofollow", "severity": "warning"})

        return max(0, score), issues

    @staticmethod
    def _check_technical(html: str) -> tuple[int, list[dict]]:
        """Check technical SEO elements."""
        issues = []
        score = 10

        if not re.search(r'rel=["\']canonical["\']', html, re.IGNORECASE):
            score -= 3
            issues.append({"category": "technical", "issue": "Missing canonical tag", "severity": "warning"})

        robots = re.search(r'name=["\']robots["\'][^>]+content=["\']([^"\']*)["\']', html, re.IGNORECASE)
        if robots and "noindex" in robots.group(1).lower():
            score -= 5
            issues.append({"category": "technical", "issue": "Page has noindex", "severity": "critical"})

        hreflang = re.findall(r'hreflang=["\']([^"\']*)["\']', html, re.IGNORECASE)
        if hreflang:
            score += 1

        og_tags = re.findall(r'property=["\']og:[^"\']*["\']', html, re.IGNORECASE)
        if len(og_tags) < 3:
            score -= 2
            issues.append({"category": "technical", "issue": "Few Open Graph tags ({})".format(len(og_tags)), "severity": "info"})

        return max(0, score), issues

    @staticmethod
    def _check_ux(html: str) -> tuple[int, list[dict]]:
        """Check UX-related SEO factors."""
        issues = []
        score = 10

        if 'viewport' not in html.lower():
            score -= 5
            issues.append({"category": "ux", "issue": "Missing viewport meta tag", "severity": "critical"})

        tables = len(re.findall(r'<table[^>]*>', html, re.IGNORECASE))
        if tables > 0:
            score -= 1
            issues.append({"category": "ux", "issue": "{} tables may need responsive design".format(tables), "severity": "info"})

        iframes = len(re.findall(r'<iframe[^>]*>', html, re.IGNORECASE))
        if iframes > 2:
            score -= 1
            issues.append({"category": "ux", "issue": "Many iframes ({})".format(iframes), "severity": "info"})

        forms = len(re.findall(r'<form[^>]*>', html, re.IGNORECASE))
        if forms > 0:
            score += 1

        return max(0, score), issues

    @staticmethod
    def _calculate_grade(score: int) -> str:
        """Calculate letter grade."""
        if score >= 90:
            return "A"
        elif score >= 80:
            return "B"
        elif score >= 70:
            return "C"
        elif score >= 60:
            return "D"
        else:
            return "F"

class ContentOptimizer:
    """Content optimization suggestions."""

    @staticmethod
    def analyze_content(html: str, target_keyword: str = None) -> dict:
        """Analyze content for optimization opportunities."""
        text = re.sub(r'<[^>]+>', ' ', html)
        text = re.sub(r'\s+', ' ', text).strip()
        words = text.lower().split()

        suggestions = []

        if target_keyword:
            keyword_count = words.count(target_keyword.lower())
            density = (keyword_count / len(words)) * 100 if words else 0
            if density < 0.5:
                suggestions.append({
                    "issue": "Low keyword density",
                    "current": "{:.1f}%".format(density),
                    "recommendation": "Increase keyword usage naturally"
                })
            elif density > 3:
                suggestions.append({
                    "issue": "High keyword density",
                    "current": "{:.1f}%".format(density),
                    "recommendation": "Reduce keyword stuffing"
                })

        avg_sentence = len(words) / max(1, text.count('.') + text.count('!') + text.count('?'))
        if avg_sentence > 25:
            suggestions.append({
                "issue": "Long sentences",
                "current": "{:.0f} words/sentence".format(avg_sentence),
                "recommendation": "Break into shorter sentences"
            })

        passive_indicators = ["was", "were", "been", "being", "is", "are"]
        passive_count = sum(1 for w in words if w in passive_indicators)
        if passive_count > len(words) * 0.15:
            suggestions.append({
                "issue": "Possible passive voice overuse",
                "current": "{:.0f}% passive indicators".format(passive_count / len(words) * 100),
                "recommendation": "Use active voice for clarity"
            })

        return {
            "word_count": len(words),
            "suggestions": suggestions,
            "readability_score": max(0, 100 - int(avg_sentence * 2))
        }
