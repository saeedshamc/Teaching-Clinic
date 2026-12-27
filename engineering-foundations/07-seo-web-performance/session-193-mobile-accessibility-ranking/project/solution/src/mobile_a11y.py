"""Mobile-first indexing and accessibility as ranking factors."""
import re
from dataclasses import dataclass, field


@dataclass
class MobileCheck:
    """Mobile-friendliness check result."""
    name: str
    passed: bool
    severity: str = "high"  # high, medium, low
    description: str = ""
    fix: str = ""

    def to_dict(self) -> dict:
        return {
            "name": self.name,
            "passed": self.passed,
            "severity": self.severity,
            "description": self.description,
            "fix": self.fix,
        }


@dataclass
class AccessibilityIssue:
    """Accessibility issue."""
    type: str  # missing_alt, low_contrast, missing_label, etc.
    severity: str  # critical, serious, moderate, minor
    element: str = ""
    description: str = ""
    fix: str = ""
    wcag_criterion: str = ""  # WCAG 2.1 criterion

    def to_dict(self) -> dict:
        return {
            "type": self.type,
            "severity": self.severity,
            "element": self.element,
            "description": self.description,
            "fix": self.fix,
            "wcag_criterion": self.wcag_criterion,
        }


class MobileChecker:
    """Check mobile-friendliness."""

    @staticmethod
    def check_viewport(html: str) -> list[MobileCheck]:
        """Check viewport meta tag."""
        checks = []
        viewport_match = re.search(r'<meta[^>]+name=["\']viewport["\'][^>]+content=["\']([^"\']+)["\']', html, re.IGNORECASE)
        
        if not viewport_match:
            checks.append(MobileCheck(
                name="viewport",
                passed=False,
                severity="critical",
                description="Missing viewport meta tag",
                fix='Add <meta name="viewport" content="width=device-width, initial-scale=1">'
            ))
        else:
            content = viewport_match.group(1)
            if "width=device-width" not in content:
                checks.append(MobileCheck(
                    name="viewport_width",
                    passed=False,
                    severity="high",
                    description="Viewport doesn't include width=device-width",
                    fix='Use content="width=device-width, initial-scale=1"'
                ))
            else:
                checks.append(MobileCheck(
                    name="viewport",
                    passed=True,
                    description="Viewport meta tag present"
                ))
        
        return checks

    @staticmethod
    def check_touch_targets(html: str) -> list[MobileCheck]:
        """Check touch target sizes."""
        checks = []
        
        # Check for small buttons/links
        button_pattern = r'<button[^>]*>(.*?)</button>'
        link_pattern = r'<a[^>]*>(.*?)</a>'
        
        # This is a simplified check - real implementation would need CSS parsing
        # For now, check for inline styles that might indicate small targets
        small_style_pattern = r'(?:width|height|min-width|min-height):\s*(?:[0-9]|1[0-9]|2[0-9])(?:px|em|rem)'
        
        if re.search(small_style_pattern, html, re.IGNORECASE):
            checks.append(MobileCheck(
                name="touch_targets",
                passed=False,
                severity="medium",
                description="Possible small touch targets detected",
                fix="Ensure touch targets are at least 44x44px (WCAG 2.5.5)"
            ))
        else:
            checks.append(MobileCheck(
                name="touch_targets",
                passed=True,
                description="Touch targets appear adequate"
            ))
        
        return checks

    @staticmethod
    def check_font_size(html: str) -> list[MobileCheck]:
        """Check font sizes for mobile readability."""
        checks = []
        
        # Check for very small font sizes
        small_font_pattern = r'font-size:\s*(?:[0-9]|1[0-2])(?:px|pt|em|rem)'
        
        if re.search(small_font_pattern, html, re.IGNORECASE):
            checks.append(MobileCheck(
                name="font_size",
                passed=False,
                severity="medium",
                description="Small font sizes detected (<13px)",
                fix="Use minimum 16px font size for body text"
            ))
        else:
            checks.append(MobileCheck(
                name="font_size",
                passed=True,
                description="Font sizes appear adequate"
            ))
        
        return checks

    @staticmethod
    def check_horizontal_scroll(html: str) -> list[MobileCheck]:
        """Check for horizontal scroll issues."""
        checks = []
        
        # Check for fixed widths that might cause horizontal scroll
        fixed_width_pattern = r'width:\s*(?:[0-9]{4,})px'
        
        if re.search(fixed_width_pattern, html, re.IGNORECASE):
            checks.append(MobileCheck(
                name="horizontal_scroll",
                passed=False,
                severity="medium",
                description="Fixed width >1000px may cause horizontal scroll",
                fix="Use responsive units (%, vw, max-width)"
            ))
        else:
            checks.append(MobileCheck(
                name="horizontal_scroll",
                passed=True,
                description="No obvious horizontal scroll issues"
            ))
        
        return checks

    @staticmethod
    def analyze_page(html: str) -> dict:
        """Full mobile-friendliness analysis."""
        checks = []
        checks.extend(MobileChecker.check_viewport(html))
        checks.extend(MobileChecker.check_touch_targets(html))
        checks.extend(MobileChecker.check_font_size(html))
        checks.extend(MobileChecker.check_horizontal_scroll(html))
        
        passed = sum(1 for c in checks if c.passed)
        total = len(checks)
        
        return {
            "mobile_friendly": passed == total,
            "score": round(passed / total * 100, 1) if total > 0 else 0,
            "checks": [c.to_dict() for c in checks],
            "failed_checks": [c.to_dict() for c in checks if not c.passed],
        }


class AccessibilityChecker:
    """Check accessibility (WCAG 2.1)."""

    @staticmethod
    def check_images_alt(html: str) -> list[AccessibilityIssue]:
        """Check images have alt text."""
        issues = []
        img_pattern = r'<img[^>]+src=["\']([^"\']+)["\'][^>]*>'
        
        for match in re.findall(img_pattern, html, re.IGNORECASE):
            img_tag = re.search(rf'<img[^>]+src=["\']{re.escape(match)}["\'][^>]*>', html, re.IGNORECASE)
            if img_tag:
                tag = img_tag.group(0)
                if 'alt=' not in tag:
                    issues.append(AccessibilityIssue(
                        type="missing_alt",
                        severity="critical",
                        element=match,
                        description="Image missing alt text",
                        fix='Add alt="description" to img tag',
                        wcag_criterion="1.1.1 Non-text Content"
                    ))
                elif re.search(r'alt=["\']\s*["\']', tag):
                    # Empty alt
                    issues.append(AccessibilityIssue(
                        type="empty_alt",
                        severity="serious",
                        element=match,
                        description="Image has empty alt text",
                        fix="Add descriptive alt text or alt=\"\" for decorative images",
                        wcag_criterion="1.1.1 Non-text Content"
                    ))
        
        return issues

    @staticmethod
    def check_form_labels(html: str) -> list[AccessibilityIssue]:
        """Check form inputs have labels."""
        issues = []
        input_pattern = r'<input[^>]+type=["\'](?!hidden|submit|button|reset)[^>]*>'
        
        for match in re.findall(input_pattern, html, re.IGNORECASE):
            input_tag = re.search(rf'<input[^>]+type=["\'](?!hidden|submit|button|reset)[^>]*>', html, re.IGNORECASE)
            if input_tag:
                tag = input_tag.group(0)
                has_id = 'id=' in tag
                has_aria = 'aria-label' in tag or 'aria-labelledby' in tag
                
                if not has_id and not has_aria:
                    issues.append(AccessibilityIssue(
                        type="missing_label",
                        severity="serious",
                        element=tag[:50],
                        description="Form input missing label",
                        fix="Add <label> or aria-label attribute",
                        wcag_criterion="3.3.2 Labels or Instructions"
                    ))
        
        return issues

    @staticmethod
    def check_heading_structure(html: str) -> list[AccessibilityIssue]:
        """Check heading hierarchy."""
        issues = []
        headings = re.findall(r'<h([1-6])[^>]*>(.*?)</h\1>', html, re.IGNORECASE | re.DOTALL)
        
        if not headings:
            issues.append(AccessibilityIssue(
                type="no_headings",
                severity="moderate",
                description="No headings found",
                fix="Add proper heading hierarchy (h1-h6)",
                wcag_criterion="1.3.1 Info and Relationships"
            ))
            return issues
        
        # Check for skipped levels
        levels = [int(h[0]) for h in headings]
        for i in range(1, len(levels)):
            if levels[i] > levels[i-1] + 1:
                issues.append(AccessibilityIssue(
                    type="skipped_heading",
                    severity="moderate",
                    description=f"Heading level skipped: h{levels[i-1]} → h{levels[i]}",
                    fix="Don't skip heading levels",
                    wcag_criterion="1.3.1 Info and Relationships"
                ))
        
        # Check for multiple h1
        h1_count = levels.count(1)
        if h1_count > 1:
            issues.append(AccessibilityIssue(
                type="multiple_h1",
                severity="moderate",
                description=f"Multiple h1 tags found ({h1_count})",
                fix="Use only one h1 per page",
                wcag_criterion="1.3.1 Info and Relationships"
            ))
        
        return issues

    @staticmethod
    def check_color_contrast(html: str) -> list[AccessibilityIssue]:
        """Check for potential color contrast issues."""
        issues = []
        
        # Check for light text on light backgrounds (simplified)
        light_colors = ["#fff", "#ffffff", "white", "#f0f0f0", "#fafafa"]
        
        for color in light_colors:
            if color in html.lower():
                # This is a very simplified check
                issues.append(AccessibilityIssue(
                    type="potential_contrast",
                    severity="moderate",
                    description="Light color detected — verify contrast ratio",
                    fix="Ensure contrast ratio ≥ 4.5:1 for normal text",
                    wcag_criterion="1.4.3 Contrast (Minimum)"
                ))
                break
        
        return issues

    @staticmethod
    def check_keyboard_access(html: str) -> list[AccessibilityIssue]:
        """Check keyboard accessibility."""
        issues = []
        
        # Check for onclick without keyboard support
        onclick_pattern = r'onclick=["\'][^"\']*["\']'
        if re.search(onclick_pattern, html, re.IGNORECASE):
            issues.append(AccessibilityIssue(
                type="onclick_only",
                severity="serious",
                description="onclick handler may not be keyboard accessible",
                fix="Use <button> or add tabindex and onkeydown",
                wcag_criterion="2.1.1 Keyboard"
            ))
        
        return issues

    @staticmethod
    def analyze_page(html: str) -> dict:
        """Full accessibility analysis."""
        issues = []
        issues.extend(AccessibilityChecker.check_images_alt(html))
        issues.extend(AccessibilityChecker.check_form_labels(html))
        issues.extend(AccessibilityChecker.check_heading_structure(html))
        issues.extend(AccessibilityChecker.check_color_contrast(html))
        issues.extend(AccessibilityChecker.check_keyboard_access(html))
        
        critical = sum(1 for i in issues if i.severity == "critical")
        serious = sum(1 for i in issues if i.severity == "serious")
        moderate = sum(1 for i in issues if i.severity == "moderate")
        minor = sum(1 for i in issues if i.severity == "minor")
        
        return {
            "total_issues": len(issues),
            "critical": critical,
            "serious": serious,
            "moderate": moderate,
            "minor": minor,
            "score": max(0, 100 - (critical * 25 + serious * 15 + moderate * 5 + minor * 2)),
            "issues": [i.to_dict() for i in issues],
        }


class RankingFactors:
    """Mobile and accessibility ranking factors."""

    @staticmethod
    def mobile_first_indexing() -> dict:
        """Mobile-first indexing information."""
        return {
            "enabled": True,
            "since": "2019-03-26",
            "description": "Google indexes mobile version of pages",
            "requirements": [
                "Mobile-friendly design",
                "Viewport meta tag",
                "Responsive design",
                "Fast mobile loading",
                "Touch-friendly elements",
            ],
            "impact": "Mobile version is primary for indexing and ranking",
        }

    @staticmethod
    def accessibility_ranking() -> dict:
        """Accessibility as ranking factor."""
        return {
            "is_ranking_factor": True,
            "since": "2021",
            "description": "Accessibility is a page experience signal",
            "wcag_level": "WCAG 2.1 Level AA",
            "key_areas": [
                "Text alternatives (alt text)",
                "Keyboard navigation",
                "Color contrast",
                "Form labels",
                "Heading structure",
                "ARIA landmarks",
            ],
            "tools": [
                "axe DevTools",
                "Lighthouse Accessibility audit",
                "WAVE browser extension",
                "NVDA/JAWS screen readers",
            ],
        }

    @staticmethod
    def generate_checklist() -> list[str]:
        """Generate mobile + accessibility checklist."""
        return [
            "✅ Viewport meta tag present",
            "✅ Responsive design (no horizontal scroll)",
            "✅ Touch targets ≥ 44x44px",
            "✅ Font size ≥ 16px for body text",
            "✅ Images have alt text",
            "✅ Form inputs have labels",
            "✅ Proper heading hierarchy (h1-h6)",
            "✅ Color contrast ≥ 4.5:1",
            "✅ Keyboard navigation works",
            "✅ No keyboard traps",
            "✅ Focus indicators visible",
            "✅ ARIA landmarks present",
            "✅ Skip navigation link",
            "✅ Test with screen reader",
        ]
