"""INP (Interaction to Next Paint) and CLS (Cumulative Layout Shift) fixes.

INP: measures responsiveness to user interactions.
CLS: measures visual stability — unexpected layout shifts.
"""
import re
from dataclasses import dataclass, field


# CLS thresholds
CLS_THRESHOLDS = {
    "good": 0.1,
    "needs_improvement": 0.25,
    "poor": float("inf"),
}

# INP thresholds (ms)
INP_THRESHOLDS = {
    "good": 200,
    "needs_improvement": 500,
    "poor": float("inf"),
}


@dataclass
class LayoutShift:
    """A single layout shift event."""
    value: float  # shift score (0-1)
    sources: list[dict] = field(default_factory=list)
    timestamp: float = None
    had_recent_input: bool = False

    def to_dict(self) -> dict:
        return {
            "value": self.value,
            "sources": self.sources,
            "timestamp": self.timestamp,
            "had_recent_input": self.had_recent_input,
        }


@dataclass
class InteractionEvent:
    """A user interaction event for INP measurement."""
    type: str  # click, keydown, tap
    timestamp: float
    processing_time: float  # ms
    presentation_delay: float  # ms
    input_delay: float  # ms

    @property
    def total_delay(self) -> float:
        return self.processing_time + self.presentation_delay + self.input_delay

    def to_dict(self) -> dict:
        return {
            "type": self.type,
            "timestamp": self.timestamp,
            "processing_time": self.processing_time,
            "presentation_delay": self.presentation_delay,
            "input_delay": self.input_delay,
            "total_delay": self.total_delay,
        }


class CLSAnalyzer:
    """Analyze and fix Cumulative Layout Shift."""

    @staticmethod
    def calculate_cls(shifts: list[LayoutShift]) -> float:
        """Calculate CLS from layout shift events."""
        total = 0.0
        for shift in shifts:
            if not shift.had_recent_input:
                total += shift.value
        return total

    @staticmethod
    def identify_shift_causes(html: str) -> list[dict]:
        """Identify potential CLS causes in HTML."""
        issues = []

        # Images without dimensions
        img_pattern = r'<img[^>]+src=["\']([^"\']+)["\'][^>]*>'
        for match in re.findall(img_pattern, html, re.IGNORECASE):
            img_tag = re.search(rf'<img[^>]+src=["\']{re.escape(match)}["\'][^>]*>', html, re.IGNORECASE)
            if img_tag:
                tag = img_tag.group(0)
                if 'width=' not in tag or 'height=' not in tag:
                    issues.append({
                        "severity": "high",
                        "type": "image_no_dimensions",
                        "element": match,
                        "issue": "Image missing width/height attributes",
                        "fix": "Add width and height attributes to prevent layout shift"
                    })

        # Iframes without dimensions
        iframe_pattern = r'<iframe[^>]+src=["\']([^"\']+)["\'][^>]*>'
        for match in re.findall(iframe_pattern, html, re.IGNORECASE):
            iframe_tag = re.search(rf'<iframe[^>]+src=["\']{re.escape(match)}["\'][^>]*>', html, re.IGNORECASE)
            if iframe_tag:
                tag = iframe_tag.group(0)
                if 'width=' not in tag or 'height=' not in tag:
                    issues.append({
                        "severity": "high",
                        "type": "iframe_no_dimensions",
                        "element": match,
                        "issue": "Iframe missing width/height attributes",
                        "fix": "Add width and height attributes"
                    })

        # Ads/embeds without reserved space
        ad_pattern = r'class=["\'][^"\']*(?:ad|ads|advertisement|embed)[^"\']*["\']'
        if re.search(ad_pattern, html, re.IGNORECASE):
            issues.append({
                "severity": "medium",
                "type": "ad_no_reserved_space",
                "issue": "Ad/embed may cause layout shift",
                "fix": "Reserve space with min-height or aspect-ratio"
            })

        # Dynamically injected content
        script_pattern = r'<script[^>]*>[^<]*(?:appendChild|insertBefore|innerHTML)[^<]*</script>'
        if re.search(script_pattern, html, re.IGNORECASE):
            issues.append({
                "severity": "medium",
                "type": "dynamic_content",
                "issue": "Dynamic content injection may cause layout shift",
                "fix": "Reserve space before injecting content"
            })

        # Fonts without display=swap
        font_pattern = r'font-family:\s*["\']?([^"\';]+)["\']?'
        font_faces = re.findall(r'@font-face\s*{[^}]+}', html, re.IGNORECASE)
        for ff in font_faces:
            if 'font-display' not in ff:
                issues.append({
                    "severity": "medium",
                    "type": "font_no_display",
                    "issue": "Font without font-display may cause FOIT/FOUT",
                    "fix": "Add font-display: swap to @font-face"
                })

        return issues

    @staticmethod
    def generate_cls_fixes(issues: list[dict]) -> list[dict]:
        """Generate specific fixes for CLS issues."""
        fixes = []
        for issue in issues:
            if issue["type"] == "image_no_dimensions":
                fixes.append({
                    "issue": issue["element"],
                    "fix": f'Add width="..." height="..." to <img src="{issue["element"]}">',
                    "code": f'<img src="{issue["element"]}" width="800" height="600" alt="...">'
                })
            elif issue["type"] == "iframe_no_dimensions":
                fixes.append({
                    "issue": issue["element"],
                    "fix": f'Add width/height to iframe or use aspect-ratio CSS',
                    "code": f'<iframe src="{issue["element"]}" width="560" height="315"></iframe>'
                })
            elif issue["type"] == "ad_no_reserved_space":
                fixes.append({
                    "issue": "Ad/embed",
                    "fix": "Reserve space with CSS",
                    "code": ".ad-container { min-height: 250px; } /* or aspect-ratio */"
                })
            elif issue["type"] == "font_no_display":
                fixes.append({
                    "issue": "Font loading",
                    "fix": "Add font-display: swap",
                    "code": "@font-face { font-family: 'X'; src: ...; font-display: swap; }"
                })
            elif issue["type"] == "dynamic_content":
                fixes.append({
                    "issue": "Dynamic content",
                    "fix": "Reserve space before injection",
                    "code": "element.style.minHeight = '300px'; // before content loads"
                })
        return fixes

    @staticmethod
    def analyze(html: str, cls_value: float = None) -> dict:
        """Full CLS analysis."""
        issues = CLSAnalyzer.identify_shift_causes(html)
        fixes = CLSAnalyzer.generate_cls_fixes(issues)

        rating = "good"
        if cls_value:
            if cls_value > 0.25:
                rating = "poor"
            elif cls_value > 0.1:
                rating = "needs_improvement"

        return {
            "cls_value": cls_value,
            "cls_rating": rating,
            "issues_found": len(issues),
            "issues": issues,
            "fixes": fixes,
        }


class INPAnalyzer:
    """Analyze and fix INP (Interaction to Next Paint)."""

    @staticmethod
    def analyze_interactions(events: list[InteractionEvent]) -> dict:
        """Analyze INP from interaction events."""
        if not events:
            return {"inp": None, "rating": "no_data", "events": []}

        # INP is the 98th percentile of interaction delays
        delays = sorted([e.total_delay for e in events])
        p98_index = int(len(delays) * 0.98)
        inp_value = delays[min(p98_index, len(delays) - 1)]

        rating = "good"
        if inp_value > 500:
            rating = "poor"
        elif inp_value > 200:
            rating = "needs_improvement"

        return {
            "inp": round(inp_value, 2),
            "rating": rating,
            "total_interactions": len(events),
            "worst_interactions": sorted(events, key=lambda e: e.total_delay, reverse=True)[:5],
        }

    @staticmethod
    def identify_inp_causes(js_code: str) -> list[dict]:
        """Identify potential INP causes in JavaScript."""
        issues = []

        # Long synchronous tasks
        if re.search(r'for\s*\([^)]*\)\s*{[^}]{500,}', js_code, re.DOTALL):
            issues.append({
                "severity": "high",
                "type": "long_loop",
                "issue": "Long synchronous loop may block main thread",
                "fix": "Break into chunks or use Web Workers"
            })

        # Heavy DOM manipulation
        if re.search(r'(?:appendChild|insertBefore|innerHTML)\s*\(', js_code):
            issues.append({
                "severity": "medium",
                "type": "dom_manipulation",
                "issue": "DOM manipulation in event handler",
                "fix": "Batch DOM updates, use requestAnimationFrame"
            })

        # Expensive layout reads
        if re.search(r'(?:offsetWidth|offsetHeight|clientWidth|clientHeight|getBoundingClientRect)', js_code):
            issues.append({
                "severity": "medium",
                "type": "layout_thrash",
                "issue": "Layout reads may cause reflow",
                "fix": "Batch reads before writes, use ResizeObserver"
            })

        # Missing debounce/throttle
        if re.search(r'addEventListener\s*\(\s*["\'](?:scroll|resize|mousemove|input)["\']', js_code):
            issues.append({
                "severity": "medium",
                "type": "unthrottled_events",
                "issue": "High-frequency events without throttling",
                "fix": "Add debounce or throttle to event handlers"
            })

        # Large JSON parsing
        if re.search(r'JSON\.parse\s*\(', js_code):
            issues.append({
                "severity": "low",
                "type": "json_parse",
                "issue": "JSON parsing may block main thread",
                "fix": "Parse in chunks or use Web Worker"
            })

        # Missing requestIdleCallback
        if re.search(r'setTimeout\s*\(\s*\(\s*\)\s*=>\s*{[^}]{200,}', js_code, re.DOTALL):
            issues.append({
                "severity": "low",
                "type": "heavy_timeout",
                "issue": "Heavy work in setTimeout",
                "fix": "Use requestIdleCallback for non-critical work"
            })

        return issues

    @staticmethod
    def generate_inp_fixes(issues: list[dict]) -> list[dict]:
        """Generate INP fixes."""
        fixes = []
        for issue in issues:
            fixes.append({
                "issue": issue["type"],
                "severity": issue["severity"],
                "recommendation": issue["fix"],
            })
        return fixes

    @staticmethod
    def analyze(js_code: str, interactions: list[InteractionEvent] = None) -> dict:
        """Full INP analysis."""
        issues = INPAnalyzer.identify_inp_causes(js_code)
        fixes = INPAnalyzer.generate_inp_fixes(issues)

        result = {
            "issues_found": len(issues),
            "issues": issues,
            "fixes": fixes,
        }

        if interactions:
            result["interaction_analysis"] = INPAnalyzer.analyze_interactions(interactions)

        return result
