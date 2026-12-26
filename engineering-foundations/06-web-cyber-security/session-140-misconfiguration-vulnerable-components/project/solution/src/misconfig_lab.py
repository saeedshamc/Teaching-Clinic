"""Security misconfiguration & vulnerable components detection."""
import re, json
from dataclasses import dataclass

@dataclass
class ConfigIssue:
    severity: str
    category: str
    description: str
    remediation: str

@dataclass
class DependencyInfo:
    name: str
    version: str
    cve_count: int = 0
    known_vulns: list[str] = None

# ---------- Misconfiguration checks ----------

MISCONFIG_PATTERNS = {
    "debug_mode": {
        "patterns": [r'DEBUG\s*=\s*True', r'debug\s*=\s*True', r'DEBUG\s*=\s*1'],
        "severity": "HIGH",
        "category": "A05",
        "description": "Debug mode enabled in production",
        "remediation": "Set DEBUG=False, use proper logging",
    },
    "default_credentials": {
        "patterns": [r'admin.*admin', r'password.*password', r'root.*root', r'test.*test'],
        "severity": "CRITICAL",
        "category": "A07",
        "description": "Default/weak credentials detected",
        "remediation": "Change all default passwords immediately",
    },
    "missing_security_headers": {
        "patterns": [r'X-Frame-Options', r'Content-Security-Policy', r'Strict-Transport-Security'],
        "severity": "MEDIUM",
        "category": "A05",
        "description": "Security headers missing or incomplete",
        "remediation": "Add CSP, HSTS, X-Frame-Options, X-Content-Type-Options",
    },
    "permissive_cors": {
        "patterns": [r'Access-Control-Allow-Origin.*\*', r'CORS.*\*', r'allow_origins.*\*'],
        "severity": "HIGH",
        "category": "A05",
        "description": "Permissive CORS policy",
        "remediation": "Restrict allowed origins to specific domains",
    },
    "directory_listing": {
        "patterns": [r'Options\s+Indexes', r'autoindex', r'directory_listing'],
        "severity": "MEDIUM",
        "category": "A05",
        "description": "Directory listing enabled",
        "remediation": "Disable directory listing in web server config",
    },
    "verbose_errors": {
        "patterns": [r'stack.?trace', r'traceback', r'exception.*details', r'error.*details'],
        "severity": "MEDIUM",
        "category": "A05",
        "description": "Verbose error messages may leak info",
        "remediation": "Use generic error messages in production",
    },
    "unnecessary_services": {
        "patterns": [r'ftp', r'telnet', r'port\s+23', r'port\s+21'],
        "severity": "HIGH",
        "category": "A05",
        "description": "Unnecessary/insecure services enabled",
        "remediation": "Disable FTP, Telnet; use SSH/SFTP only",
    },
    "weak_tls": {
        "patterns": [r'TLSv1\.0', r'TLSv1\.1', r'SSLv3', r'RC4', r'DES'],
        "severity": "HIGH",
        "category": "A02",
        "description": "Weak TLS/SSL configuration",
        "remediation": "Use TLS 1.2+ with strong ciphers only",
    },
}

def scan_config_file(content: str, filename: str = "") -> list[ConfigIssue]:
    """Scan config/code file for misconfigurations."""
    issues = []
    for name, check in MISCONFIG_PATTERNS.items():
        for pattern in check["patterns"]:
            if re.search(pattern, content, re.IGNORECASE):
                # For headers check, verify absence means issue
                if name == "missing_security_headers":
                    found = sum(1 for p in check["patterns"] if re.search(p, content, re.IGNORECASE))
                    if found < len(check["patterns"]):
                        issues.append(ConfigIssue(check["severity"], check["category"], check["description"], check["remediation"]))
                        break
                else:
                    issues.append(ConfigIssue(check["severity"], check["category"], check["description"], check["remediation"]))
                    break
    return issues

def scan_dependency_file(content: str) -> list[DependencyInfo]:
    """Parse requirements.txt / package.json for dependencies."""
    deps = []
    for line in content.splitlines():
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        # requirements.txt format: package==version
        match = re.match(r'([a-zA-Z0-9_-]+)(?:==|>=|<=|~=|>|<)?([\d.]+)?', line)
        if match:
            deps.append(DependencyInfo(
                name=match.group(1),
                version=match.group(2) or "unknown",
            ))
    return deps

def check_eol_dependencies(deps: list[DependencyInfo]) -> list[dict]:
    """Check for end-of-life or known-vulnerable dependencies."""
    # Simplified EOL list (real check would use OSV/NVD)
    EOL_VERSIONS = {
        "django": ["1.", "2."],
        "requests": ["2.0", "2.1"],
        "flask": ["0.", "1."],
        "python": ["2.", "3.5", "3.6", "3.7"],
        "node": ["8.", "10.", "12."],
    }
    findings = []
    for dep in deps:
        for pkg, eol_prefixes in EOL_VERSIONS.items():
            if dep.name.lower() == pkg:
                for prefix in eol_prefixes:
                    if dep.version.startswith(prefix):
                        findings.append({
                            "package": dep.name,
                            "version": dep.version,
                            "issue": f"Potentially EOL version ({prefix}x)",
                            "severity": "HIGH",
                        })
    return findings

def generate_hardening_checklist() -> list[str]:
    """Return security hardening checklist."""
    return [
        "Disable debug mode in production",
        "Change all default passwords",
        "Enable HTTPS with TLS 1.2+ only",
        "Add security headers (CSP, HSTS, X-Frame-Options)",
        "Restrict CORS to specific origins",
        "Disable directory listing",
        "Remove unnecessary services (FTP, Telnet)",
        "Update all dependencies to latest stable",
        "Enable logging and monitoring",
        "Implement rate limiting",
        "Use environment variables for secrets",
        "Regular security audits",
    ]
