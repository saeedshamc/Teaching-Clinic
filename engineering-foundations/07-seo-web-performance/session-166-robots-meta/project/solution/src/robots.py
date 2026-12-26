"""Robots.txt parser/generator and meta robots directive tools."""
import re
from urllib.parse import urlparse
from dataclasses import dataclass, field

@dataclass
class RobotsRule:
    user_agent: str
    allow: list[str] = field(default_factory=list)
    disallow: list[str] = field(default_factory=list)

@dataclass
class SitemapEntry:
    loc: str
    lastmod: str = None
    changefreq: str = None
    priority: float = None

class RobotsParser:
    """Parse robots.txt into structured rules."""

    def __init__(self, content: str):
        self.content = content
        self.sitemaps: list[str] = []
        self.crawl_delay: dict[str, int] = {}
        self.rules: list[RobotsRule] = []
        self._parse()

    def _parse(self):
        """Parse robots.txt content."""
        current_agents = []
        current_rule = None

        for line in self.content.split("\n"):
            line = line.strip()
            if not line or line.startswith("#"):
                continue

            if ":" not in line:
                continue

            key, value = line.split(":", 1)
            key = key.strip().lower()
            value = value.strip()

            if key == "user-agent":
                if current_rule and (current_rule.allow or current_rule.disallow):
                    self.rules.append(current_rule)
                current_agents.append(value.lower())
                current_rule = None
            elif key == "allow":
                if current_rule is None:
                    current_rule = RobotsRule(user_agent=current_agents[-1] if current_agents else "*")
                current_rule.allow.append(value)
            elif key == "disallow":
                if current_rule is None:
                    current_rule = RobotsRule(user_agent=current_agents[-1] if current_agents else "*")
                current_rule.disallow.append(value)
            elif key == "sitemap":
                self.sitemaps.append(value)
            elif key == "crawl-delay":
                agent = current_agents[-1] if current_agents else "*"
                try:
                    self.crawl_delay[agent] = int(value)
                except ValueError:
                    pass

        if current_rule and (current_rule.allow or current_rule.disallow):
            self.rules.append(current_rule)

    def get_rules_for_agent(self, user_agent: str) -> RobotsRule:
        """Get rules for specific user agent."""
        agent_lower = user_agent.lower()
        # Find most specific match
        for rule in self.rules:
            if rule.user_agent == agent_lower:
                return rule
        # Fall back to wildcard
        for rule in self.rules:
            if rule.user_agent == "*":
                return rule
        return RobotsRule(user_agent="*", allow=["/"], disallow=[])

    def is_allowed(self, url: str, user_agent: str = "*") -> bool:
        """Check if URL is allowed for user agent."""
        parsed = urlparse(url)
        path = parsed.path or "/"
        if parsed.query:
            path += "?" + parsed.query

        rule = self.get_rules_for_agent(user_agent)

        # Find longest matching allow and disallow
        longest_allow = -1
        longest_disallow = -1

        for allowed_path in rule.allow:
            if path.startswith(allowed_path) and len(allowed_path) > longest_allow:
                longest_allow = len(allowed_path)

        for disallowed_path in rule.disallow:
            if disallowed_path and path.startswith(disallowed_path) and len(disallowed_path) > longest_disallow:
                longest_disallow = len(disallowed_path)

        # Allow wins if longer or equal
        if longest_allow >= longest_disallow and longest_allow >= 0:
            return True
        if longest_disallow > longest_allow:
            return False
        return True  # Default allow

    def get_sitemaps(self) -> list[str]:
        return self.sitemaps

class RobotsGenerator:
    """Generate robots.txt content."""

    @staticmethod
    def generate(rules: list[dict], sitemaps: list[str] = None,
                 crawl_delay: int = None) -> str:
        """Generate robots.txt from rules.

        rules: [{"user_agent": "*", "allow": ["/"], "disallow": ["/admin/"]}]
        """
        lines = []
        for rule in rules:
            lines.append(f"User-agent: {rule.get('user_agent', '*')}")
            for disallow in rule.get("disallow", []):
                if disallow:
                    lines.append(f"Disallow: {disallow}")
            for allow in rule.get("allow", []):
                lines.append(f"Allow: {allow}")
            if crawl_delay:
                lines.append(f"Crawl-delay: {crawl_delay}")
            lines.append("")

        if sitemaps:
            for sitemap in sitemaps:
                lines.append(f"Sitemap: {sitemap}")

        return "\n".join(lines)

class MetaRobots:
    """Meta robots directive parser and generator."""

    DIRECTIVES = {
        "index": True,
        "noindex": False,
        "follow": True,
        "nofollow": False,
        "noarchive": None,  # Don't cache
        "nosnippet": None,  # Don't show snippet
        "noimageindex": None,  # Don't index images
        "none": None,  # Equivalent to noindex,nofollow
        "max-snippet": None,  # Limit snippet length
        "max-image-preview": None,  # Control image preview
        "max-video-preview": None,  # Control video preview
    }

    @staticmethod
    def parse(content: str) -> dict:
        """Parse meta robots content attribute."""
        directives = {}
        for part in content.split(","):
            part = part.strip().lower()
            if ":" in part:
                key, value = part.split(":", 1)
                directives[key.strip()] = value.strip()
            elif part in MetaRobots.DIRECTIVES:
                directives[part] = MetaRobots.DIRECTIVES[part]
        return directives

    @staticmethod
    def generate(directives: dict) -> str:
        """Generate meta robots content string."""
        parts = []
        for key, value in directives.items():
            if value is None or value is True:
                parts.append(key)
            elif value is False:
                # Handle boolean false → add 'no' prefix
                if key.startswith("no"):
                    parts.append(key)
                else:
                    parts.append(f"no{key}")
            else:
                parts.append(f"{key}:{value}")
        return ",".join(parts)

    @staticmethod
    def is_indexable(directives: dict) -> bool:
        """Check if page is indexable based on directives."""
        if "none" in directives:
            return False
        if directives.get("noindex") is False or directives.get("index") is False:
            return False
        return True

    @staticmethod
    def is_followable(directives: dict) -> bool:
        """Check if links should be followed."""
        if "none" in directives:
            return False
        if directives.get("nofollow") is False or directives.get("follow") is False:
            return False
        return True

class XRobotsTag:
    """X-Robots-Tag HTTP header tools."""

    @staticmethod
    def parse(header_value: str) -> dict:
        """Parse X-Robots-Tag header."""
        # Can have multiple values separated by comma or multiple headers
        directives = {}
        for part in header_value.split(","):
            part = part.strip().lower()
            if ":" in part:
                key, value = part.split(":", 1)
                directives[key.strip()] = value.strip()
            else:
                directives[part] = True
        return directives

    @staticmethod
    def build(directives: dict) -> str:
        """Build X-Robots-Tag header value."""
        parts = []
        for key, value in directives.items():
            if value is True:
                parts.append(key)
            elif value is False:
                parts.append("no" + key)
            else:
                parts.append(key + ":" + str(value))
        return ", ".join(parts)

class RobotsValidator:
    """Validate robots.txt for common issues."""

    @staticmethod
    def validate(content: str) -> list[dict]:
        """Validate robots.txt and return issues."""
        issues = []
        parser = RobotsParser(content)

        if not parser.sitemaps:
            issues.append({"severity": "info", "issue": "No sitemap declared"})

        for rule in parser.rules:
            if rule.user_agent == "*" and "/" in rule.disallow:
                issues.append({"severity": "warning", "issue": "Disallow: / blocks entire site"})

        for rule in parser.rules:
            for path in rule.disallow:
                if path == "":
                    issues.append({"severity": "info", "issue": "Empty disallow = allow all"})
                elif len(path) <= 2:
                    issues.append({"severity": "warning", "issue": "Very broad disallow: " + path})

        seen = set()
        for rule in parser.rules:
            for path in rule.disallow:
                key = (rule.user_agent, "disallow", path)
                if key in seen:
                    issues.append({"severity": "info", "issue": "Duplicate disallow: " + path})
                seen.add(key)

        return issues
