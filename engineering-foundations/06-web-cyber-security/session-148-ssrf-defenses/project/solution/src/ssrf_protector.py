"""Advanced SSRF protection — DNS resolution, redirect chains, IPv6."""
import socket, ipaddress, re
from urllib.parse import urlparse, urljoin
from dataclasses import dataclass

@dataclass
class URLCheck:
    url: str
    safe: bool
    reason: str
    resolved_ip: str = ""
    redirects_checked: int = 0

class AdvancedSSRFProtector:
    """Comprehensive SSRF protection."""

    # Private/internal IP ranges to block
    BLOCKED_NETWORKS = [
        ipaddress.ip_network("127.0.0.0/8"),      # loopback
        ipaddress.ip_network("10.0.0.0/8"),       # private
        ipaddress.ip_network("172.16.0.0/12"),    # private
        ipaddress.ip_network("192.168.0.0/16"),   # private
        ipaddress.ip_network("169.254.0.0/16"),   # link-local
        ipaddress.ip_network("0.0.0.0/8"),        # current network
        ipaddress.ip_network("::1/128"),          # IPv6 loopback
        ipaddress.ip_network("fc00::/7"),         # IPv6 private
        ipaddress.ip_network("fe80::/10"),        # IPv6 link-local
    ]

    # Cloud metadata endpoints
    METADATA_ENDPOINTS = [
        "169.254.169.254",
        "metadata.google.internal",
        "169.254.170.2",  # AWS ECS task metadata
    ]

    ALLOWED_SCHEMES = {"http", "https"}
    MAX_REDIRECTS = 5

    def __init__(self, allowed_domains: list[str] = None,
                 allowed_ips: list[str] = None,
                 block_private: bool = True,
                 resolver=None):
        self.allowed_domains = allowed_domains or []
        self.allowed_ips = [ipaddress.ip_address(ip) for ip in (allowed_ips or [])]
        self.block_private = block_private
        self._resolver = resolver

    def is_private_ip(self, ip_str: str) -> bool:
        """Check if IP is in private/reserved range."""
        try:
            ip = ipaddress.ip_address(ip_str)
            return any(ip in net for net in self.BLOCKED_NETWORKS)
        except ValueError:
            return False

    def resolve_hostname(self, hostname: str) -> list[str]:
        """Resolve hostname to IPs (injectable for tests)."""
        if self._resolver:
            return self._resolver(hostname)
        try:
            return [info[4][0] for info in socket.getaddrinfo(hostname, None)]
        except socket.gaierror:
            return []

    def validate_url(self, url: str, depth: int = 0) -> URLCheck:
        """Validate URL against SSRF rules."""
        if depth > self.MAX_REDIRECTS:
            return URLCheck(url, False, "Too many redirects")

        try:
            parsed = urlparse(url)
        except Exception as e:
            return URLCheck(url, False, f"Invalid URL: {e}")

        # Scheme check
        if parsed.scheme not in self.ALLOWED_SCHEMES:
            return URLCheck(url, False, f"Scheme not allowed: {parsed.scheme}")

        hostname = parsed.hostname or ""

        # Blocked hostnames
        if hostname.lower() in ["localhost", "127.0.0.1", "0.0.0.0", "::1"]:
            return URLCheck(url, False, f"Blocked hostname: {hostname}")

        # Metadata endpoints
        if any(hostname.endswith(m) for m in self.METADATA_ENDPOINTS):
            return URLCheck(url, False, "Cloud metadata endpoint blocked")

        # Check if hostname is an IP
        try:
            ip = ipaddress.ip_address(hostname)
            if self.block_private and self.is_private_ip(str(ip)):
                return URLCheck(url, False, f"Private IP blocked: {ip}")
            if self.allowed_ips and ip not in self.allowed_ips:
                return URLCheck(url, False, f"IP not in whitelist: {ip}")
            return URLCheck(url, True, "OK", resolved_ip=str(ip))
        except ValueError:
            pass  # Not an IP, resolve hostname

        # Resolve hostname
        ips = self.resolve_hostname(hostname)
        if not ips:
            return URLCheck(url, False, f"Cannot resolve hostname: {hostname}")

        # Check all resolved IPs (DNS rebinding protection)
        for ip_str in ips:
            if self.block_private and self.is_private_ip(ip_str):
                return URLCheck(url, False, f"Resolves to private IP: {ip_str}")

        # Domain whitelist check
        if self.allowed_domains:
            if not any(hostname.endswith(d) for d in self.allowed_domains):
                return URLCheck(url, False, f"Domain not whitelisted: {hostname}")

        return URLCheck(url, True, "OK", resolved_ip=ips[0])

    def validate_redirect_chain(self, initial_url: str,
                                redirect_urls: list[str]) -> URLCheck:
        """Validate URL + all redirect targets."""
        check = self.validate_url(initial_url)
        if not check.safe:
            return check
        for i, redirect_url in enumerate(redirect_urls):
            redirect_check = self.validate_url(redirect_url, depth=i+1)
            if not redirect_check.safe:
                return URLCheck(
                    url=redirect_url,
                    safe=False,
                    reason=f"Redirect {i+1} blocked: {redirect_check.reason}",
                    resolved_ip=redirect_check.resolved_ip,
                    redirects_checked=i+1,
                )
        return URLCheck(initial_url, True, "OK", redirects_checked=len(redirect_urls))

    def safe_fetch(self, url: str) -> dict:
        """Validate and simulate safe fetch."""
        check = self.validate_url(url)
        if not check.safe:
            return {"error": check.reason, "blocked": True, "url": url}
        return {"url": url, "blocked": False, "resolved_ip": check.resolved_ip}

def detect_ssrf_vectors(code: str) -> list[dict]:
    """Detect SSRF-prone code patterns."""
    findings = []
    patterns = [
        (r'requests\.(get|post|put|delete|head)\(.*request\.', "HTTP request with user input"),
        (r'urllib\.request\.urlopen\(.*request\.', "urlopen with user input"),
        (r'fetch\(.*req\.(query|body|params)', "fetch with request data"),
        (r'axios\.(get|post)\(.*req\.', "axios with request data"),
        (r'http://\$\{', "template URL"),
        (r'new URL\(.*searchParams', "URL from search params"),
        (r'webhook.*url.*request', "webhook URL from request"),
        (r'callback.*url.*request', "callback URL from request"),
        (r'image.*url.*request', "image URL from request"),
        (r'proxy.*url.*request', "proxy URL from request"),
    ]
    for i, line in enumerate(code.splitlines(), 1):
        for pattern, desc in patterns:
            if re.search(pattern, line, re.IGNORECASE):
                findings.append({"line": i, "type": "ssrf", "desc": desc, "code": line.strip()})
    return findings

def generate_ssrf_rules() -> list[str]:
    """Generate SSRF protection rules for WAF/proxy."""
    return [
        "Block requests to private IP ranges (10.x, 172.16-31.x, 192.168.x)",
        "Block localhost and 127.0.0.1",
        "Block link-local addresses (169.254.x.x)",
        "Block cloud metadata endpoints",
        "Only allow http/https schemes",
        "Validate redirect targets",
        "Check DNS resolution for private IPs",
        "Rate limit outbound requests",
        "Log all outbound requests",
        "Use egress firewall rules",
    ]
