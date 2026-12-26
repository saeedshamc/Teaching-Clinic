"""Site migration planning and redirect map generation."""
import re
from dataclasses import dataclass, field
from urllib.parse import urlparse, urljoin


@dataclass
class RedirectRule:
    """A single redirect rule."""
    source: str  # Old URL path or pattern
    destination: str  # New URL path or pattern
    status: int = 301  # 301 permanent, 302 temporary, 307, 308
    is_regex: bool = False
    preserve_query: bool = True

    def to_nginx(self) -> str:
        """Generate Nginx redirect."""
        if self.is_regex:
            return f"rewrite ^{self.source}$ {self.destination} permanent;"
        return f"rewrite ^{re.escape(self.source)}$ {self.destination} permanent;"

    def to_nextjs(self) -> str:
        """Generate Next.js redirect."""
        return f"{{ source: '{self.source}', destination: '{self.destination}', permanent: {self.status == 301} }}"

    def to_dict(self) -> dict:
        return {
            "source": self.source,
            "destination": self.destination,
            "status": self.status,
            "is_regex": self.is_regex,
            "preserve_query": self.preserve_query,
        }


@dataclass
class MigrationPlan:
    """Site migration plan."""
    old_domain: str
    new_domain: str
    redirects: list[RedirectRule] = field(default_factory=list)
    preserve_query: bool = True
    update_canonical: bool = True
    update_sitemap: bool = True
    update_internal_links: bool = True
    update_schema: bool = True
    update_analytics: bool = True

    def add_redirect(self, source: str, destination: str,
                     status: int = 301, is_regex: bool = False) -> None:
        """Add redirect rule."""
        self.redirects.append(RedirectRule(
            source=source, destination=destination,
            status=status, is_regex=is_regex
        ))

    def generate_nginx_config(self) -> str:
        """Generate complete Nginx redirect config."""
        config = f"""# Migration redirects: {self.old_domain} → {self.new_domain}
server {{
    listen 80;
    server_name {self.old_domain};
    return 301 https://{self.new_domain}$request_uri;
}}

server {{
    listen 443 ssl;
    server_name {self.old_domain};
    # SSL config here

    # Individual redirects
"""
        for rule in self.redirects:
            if rule.is_regex:
                config += f"    rewrite ^{rule.source}$ {rule.destination} permanent;\n"
            else:
                config += f"    rewrite ^{re.escape(rule.source)}$ {rule.destination} permanent;\n"
        config += "}\n"
        return config

    def generate_nextjs_redirects(self) -> str:
        """Generate Next.js redirects config."""
        redirects = [r.to_nextjs() for r in self.redirects]
        return """// next.config.js
module.exports = {
  async redirects() {
    return [
""" + ",\n".join(f"      {r}" for r in redirects) + """
    ];
  },
};"""

    def generate_redirect_map(self) -> str:
        """Generate CSV redirect map."""
        lines = ["source_url,destination_url,status_code"]
        for rule in self.redirects:
            lines.append(f"{rule.source},{rule.destination},{rule.status}")
        return "\n".join(lines)


class MigrationChecker:
    """Check migration readiness and issues."""

    @staticmethod
    def check_redirect_chain(redirects: list[RedirectRule]) -> list[dict]:
        """Check for redirect chains (A→B→C)."""
        issues = []
        dest_map = {r.source: r.destination for r in redirects}

        for rule in redirects:
            if rule.destination in dest_map:
                issues.append({
                    "severity": "high",
                    "type": "redirect_chain",
                    "issue": f"Redirect chain: {rule.source} → {rule.destination} → {dest_map[rule.destination]}",
                    "fix": "Point directly to final destination"
                })

        return issues

    @staticmethod
    def check_redirect_loops(redirects: list[RedirectRule]) -> list[dict]:
        """Check for redirect loops (A→B→A)."""
        issues = []
        for rule in redirects:
            if rule.destination == rule.source:
                issues.append({
                    "severity": "critical",
                    "type": "redirect_loop",
                    "issue": f"Redirect loop: {rule.source} → {rule.destination}",
                    "fix": "Remove self-referencing redirect"
                })

        # Check for indirect loops
        dest_map = {r.source: r.destination for r in redirects}
        for rule in redirects:
            visited = set()
            current = rule.destination
            while current in dest_map:
                if current in visited:
                    issues.append({
                        "severity": "critical",
                        "type": "redirect_loop",
                        "issue": f"Redirect loop detected starting from {rule.source}",
                        "fix": "Fix redirect chain"
                    })
                    break
                visited.add(current)
                current = dest_map[current]

        return issues

    @staticmethod
    def check_status_codes(redirects: list[RedirectRule]) -> list[dict]:
        """Check redirect status codes."""
        issues = []
        for rule in redirects:
            if rule.status == 302:
                issues.append({
                    "severity": "medium",
                    "type": "temporary_redirect",
                    "issue": f"Temporary redirect (302) for {rule.source}",
                    "fix": "Use 301 for permanent migrations"
                })
            if rule.status not in [301, 302, 307, 308]:
                issues.append({
                    "severity": "high",
                    "type": "invalid_status",
                    "issue": f"Invalid redirect status {rule.status} for {rule.source}",
                    "fix": "Use 301, 302, 307, or 308"
                })
        return issues

    @staticmethod
    def generate_migration_checklist(plan: MigrationPlan) -> list[str]:
        """Generate migration checklist."""
        return [
            "✅ Set up 301 redirects from old to new domain",
            "✅ Update canonical tags to new domain",
            "✅ Update sitemap.xml with new URLs",
            "✅ Update internal links",
            "✅ Update structured data (schema.org)",
            "✅ Update Google Search Console",
            "✅ Update Google Analytics/GTM",
            "✅ Update social media profiles",
            "✅ Update email signatures",
            "✅ Monitor 404 errors in GSC",
            "✅ Monitor redirect chains",
            "✅ Keep old domain redirects for 1+ year",
        ]


class URLMapper:
    """Map old URLs to new URLs."""

    @staticmethod
    def map_url(old_url: str, old_domain: str, new_domain: str,
                path_mapping: dict = None) -> str:
        """Map old URL to new URL."""
        parsed = urlparse(old_url)
        path = parsed.path

        # Apply path mapping if exists
        if path_mapping and path in path_mapping:
            path = path_mapping[path]

        # Build new URL
        new_url = urljoin(f"https://{new_domain}", path)
        if parsed.query:
            new_url += f"?{parsed.query}"
        return new_url

    @staticmethod
    def generate_redirect_rules(old_urls: list[str], old_domain: str,
                                new_domain: str, path_mapping: dict = None) -> list[RedirectRule]:
        """Generate redirect rules for URL list."""
        rules = []
        for old_url in old_urls:
            new_url = URLMapper.map_url(old_url, old_domain, new_domain, path_mapping)
            old_path = urlparse(old_url).path
            new_path = urlparse(new_url).path
            rules.append(RedirectRule(source=old_path, destination=new_path, status=301))
        return rules
