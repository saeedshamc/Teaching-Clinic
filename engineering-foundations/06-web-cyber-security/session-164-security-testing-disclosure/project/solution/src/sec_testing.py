"""Security testing: SAST, DAST, dependency audit, responsible disclosure."""
import re, json, time, hashlib
from dataclasses import dataclass, field
from enum import Enum
from urllib.parse import urlparse

class FindingSeverity(Enum):
    CRITICAL = "critical"
    HIGH = "high"
    MEDIUM = "medium"
    LOW = "low"
    INFO = "info"

@dataclass
class SecurityFinding:
    title: str
    severity: FindingSeverity
    category: str  # sast, dast, dependency, config
    description: str
    file: str = None
    line: int = None
    cwe: str = None
    remediation: str = None
    evidence: str = None

class SASTScanner:
    """Static Application Security Testing — pattern-based."""

    PATTERNS = [
        # SQL Injection
        (r"execute\s*\(\s*[f'\"].*%s.*['\"]", "sql_injection", FindingSeverity.CRITICAL,
         "SQL query with string formatting", "Use parameterized queries"),
        (r"execute\s*\(\s*f['\"]", "sql_injection", FindingSeverity.CRITICAL,
         "f-string in SQL query", "Use parameterized queries"),
        (r"\.format\s*\(.*\)\s*\)", "sql_injection", FindingSeverity.HIGH,
         "String formatting in query", "Use parameterized queries"),
        # Command Injection
        (r"os\.system\s*\(", "command_injection", FindingSeverity.CRITICAL,
         "os.system() with potential user input", "Use subprocess with list args"),
        (r"subprocess\.(call|run|Popen)\s*\(\s*shell\s*=\s*True", "command_injection",
         FindingSeverity.CRITICAL, "shell=True in subprocess", "Use shell=False with list"),
        # XSS
        (r"innerHTML\s*=", "xss", FindingSeverity.HIGH,
         "innerHTML assignment", "Use textContent or sanitize"),
        (r"document\.write\s*\(", "xss", FindingSeverity.HIGH,
         "document.write()", "Use DOM APIs"),
        # Hardcoded secrets
        (r"(?i)(password|secret|key|token)\s*=\s*['\"][^'\"]{8,}['\"]",
         "hardcoded_secret", FindingSeverity.CRITICAL,
         "Hardcoded credential", "Use environment variables or secret manager"),
        # Insecure crypto
        (r"hashlib\.(md5|sha1)\s*\(", "weak_crypto", FindingSeverity.HIGH,
         "Weak hash algorithm", "Use SHA-256 or bcrypt"),
        (r"random\.(random|randint|choice)\s*\(", "weak_random", FindingSeverity.MEDIUM,
         "Non-cryptographic random", "Use secrets module"),
        # Debug mode
        (r"DEBUG\s*=\s*True", "debug_mode", FindingSeverity.HIGH,
         "Debug mode enabled", "Disable in production"),
        # Eval/exec
        (r"\beval\s*\(", "code_injection", FindingSeverity.CRITICAL,
         "eval() usage", "Avoid eval, use safe alternatives"),
        (r"\bexec\s*\(", "code_injection", FindingSeverity.CRITICAL,
         "exec() usage", "Avoid exec, use safe alternatives"),
    ]

    @staticmethod
    def scan_file(filepath: str, content: str) -> list[SecurityFinding]:
        """Scan a single file for security issues."""
        findings = []
        lines = content.split("\n")
        for i, line in enumerate(lines, 1):
            # Skip comments
            stripped = line.strip()
            if stripped.startswith("#") or stripped.startswith("//"):
                continue
            for pattern, category, severity, desc, remediation in SASTScanner.PATTERNS:
                if re.search(pattern, line):
                    findings.append(SecurityFinding(
                        title=f"{category}: {desc}",
                        severity=severity,
                        category="sast",
                        description=desc,
                        file=filepath,
                        line=i,
                        remediation=remediation,
                        evidence=line.strip()[:100],
                    ))
        return findings

    @staticmethod
    def scan_directory(directory: str, extensions: list[str] = None) -> list[SecurityFinding]:
        """Scan directory for security issues."""
        import os
        findings = []
        extensions = extensions or [".py", ".js", ".ts", ".java", ".go"]
        for root, dirs, files in os.walk(directory):
            # Skip common non-source dirs
            dirs[:] = [d for d in dirs if d not in [".git", "node_modules", "__pycache__", ".venv"]]
            for file in files:
                if any(file.endswith(ext) for ext in extensions):
                    filepath = os.path.join(root, file)
                    try:
                        with open(filepath, "r", encoding="utf-8", errors="ignore") as f:
                            content = f.read()
                        findings.extend(SASTScanner.scan_file(filepath, content))
                    except Exception:
                        pass
        return findings

class DASTScanner:
    """Dynamic Application Security Testing — HTTP-based checks."""

    @staticmethod
    def check_security_headers(headers: dict) -> list[SecurityFinding]:
        """Check HTTP response headers."""
        findings = []
        required = {
            "Strict-Transport-Security": ("high", "Missing HSTS"),
            "X-Content-Type-Options": ("medium", "Missing X-Content-Type-Options"),
            "X-Frame-Options": ("medium", "Missing X-Frame-Options"),
            "Content-Security-Policy": ("high", "Missing CSP"),
            "Referrer-Policy": ("low", "Missing Referrer-Policy"),
        }
        header_lower = {k.lower(): v for k, v in headers.items()}
        for header, (severity, desc) in required.items():
            if header.lower() not in header_lower:
                findings.append(SecurityFinding(
                    title=f"Missing {header}",
                    severity=FindingSeverity(severity),
                    category="dast",
                    description=desc,
                    remediation=f"Add {header} header",
                ))
        return findings

    @staticmethod
    def check_cors(headers: dict) -> list[SecurityFinding]:
        """Check CORS configuration."""
        findings = []
        cors_origin = headers.get("Access-Control-Allow-Origin", "")
        cors_credentials = headers.get("Access-Control-Allow-Credentials", "")
        if cors_origin == "*" and cors_credentials.lower() == "true":
            findings.append(SecurityFinding(
                title="CORS wildcard with credentials",
                severity=FindingSeverity.CRITICAL,
                category="dast",
                description="Wildcard origin with credentials allows any site to access data",
                remediation="Use specific origins, not wildcard",
            ))
        if cors_origin == "null":
            findings.append(SecurityFinding(
                title="CORS null origin allowed",
                severity=FindingSeverity.HIGH,
                category="dast",
                description="null origin can be exploited via sandboxed iframes",
                remediation="Remove null from allowed origins",
            ))
        return findings

    @staticmethod
    def check_cookie_security(cookies: list[dict]) -> list[SecurityFinding]:
        """Check cookie security flags."""
        findings = []
        for cookie in cookies:
            name = cookie.get("name", "unknown")
            if not cookie.get("secure", False):
                findings.append(SecurityFinding(
                    title=f"Cookie {name} missing Secure flag",
                    severity=FindingSeverity.MEDIUM,
                    category="dast",
                    description="Cookie can be sent over HTTP",
                    remediation="Add Secure flag",
                ))
            if not cookie.get("httponly", False):
                findings.append(SecurityFinding(
                    title=f"Cookie {name} missing HttpOnly flag",
                    severity=FindingSeverity.MEDIUM,
                    category="dast",
                    description="Cookie accessible via JavaScript",
                    remediation="Add HttpOnly flag",
                ))
            if not cookie.get("samesite"):
                findings.append(SecurityFinding(
                    title=f"Cookie {name} missing SameSite attribute",
                    severity=FindingSeverity.LOW,
                    category="dast",
                    description="Cookie vulnerable to CSRF",
                    remediation="Add SameSite=Lax or Strict",
                ))
        return findings

class DependencyScanner:
    """Dependency vulnerability scanning."""

    @staticmethod
    def scan_requirements(requirements_content: str) -> list[SecurityFinding]:
        """Scan requirements.txt for issues."""
        findings = []
        for line in requirements_content.split("\n"):
            line = line.strip()
            if not line or line.startswith("#"):
                continue
            if "==" not in line and ">=" in line:
                findings.append(SecurityFinding(
                    title="Unpinned dependency: " + line.split(">=")[0].strip(),
                    severity=FindingSeverity.LOW,
                    category="dependency",
                    description="Version not pinned — may install vulnerable version",
                    remediation="Pin exact version with ==",
                ))
            pkg_name = re.split(r"[=<>!~\[]", line)[0].strip().lower()
            bad_packages = ["eval", "exec", "pickle", "marshal"]
            if pkg_name in bad_packages:
                findings.append(SecurityFinding(
                    title="Dangerous package: " + pkg_name,
                    severity=FindingSeverity.HIGH,
                    category="dependency",
                    description="Package can execute arbitrary code",
                    remediation="Remove or replace package",
                ))
        return findings

class DisclosureTemplate:
    """Responsible disclosure templates and process."""

    @staticmethod
    def create_report(title: str, severity: str, description: str,
                      reproduction_steps: list[str], impact: str,
                      suggested_fix: str = None) -> dict:
        """Create vulnerability disclosure report."""
        return {
            "title": title,
            "severity": severity,
            "description": description,
            "reproduction_steps": reproduction_steps,
            "impact": impact,
            "suggested_fix": suggested_fix,
            "disclosure_timeline": {
                "reported": time.strftime("%Y-%m-%d", time.gmtime()),
                "acknowledged": None,
                "fixed": None,
                "disclosed": None,
            },
            "status": "reported",
        }

    @staticmethod
    def generate_email(report: dict, contact: str = "security@example.com") -> str:
        """Generate disclosure email."""
        steps = "\n".join("{}. {}".format(i + 1, s) for i, s in enumerate(report["reproduction_steps"]))
        return (
            "Subject: Security Vulnerability Report - " + report["title"] + "\n\n"
            "Hello,\n\n"
            "I am reporting a security vulnerability in your application.\n\n"
            "Title: " + report["title"] + "\n"
            "Severity: " + report["severity"] + "\n\n"
            "Description:\n" + report["description"] + "\n\n"
            "Reproduction Steps:\n" + steps + "\n\n"
            "Impact:\n" + report["impact"] + "\n\n"
            "Suggested Fix:\n" + (report.get("suggested_fix") or "Please review and implement appropriate fix.") + "\n\n"
            "I am reporting this responsibly and would appreciate:\n"
            "1. Acknowledgment of this report\n"
            "2. An estimated timeline for a fix\n"
            "3. Credit in any security advisory (if desired)\n\n"
            "Please let me know if you need additional information.\n\n"
            "Regards,\nSecurity Researcher\n"
        )

class SecurityTestRunner:
    """Run comprehensive security tests."""

    def __init__(self):
        self.findings = []

    def run_sast(self, directory: str) -> list[SecurityFinding]:
        """Run static analysis."""
        return SASTScanner.scan_directory(directory)

    def run_dast(self, headers: dict, cookies: list[dict] = None) -> list[SecurityFinding]:
        """Run dynamic analysis on HTTP response."""
        findings = []
        findings.extend(DASTScanner.check_security_headers(headers))
        findings.extend(DASTScanner.check_cors(headers))
        if cookies:
            findings.extend(DASTScanner.check_cookie_security(cookies))
        return findings

    def run_dependency_scan(self, requirements: str) -> list[SecurityFinding]:
        """Scan dependencies."""
        return DependencyScanner.scan_requirements(requirements)

    def generate_report(self) -> dict:
        """Generate security test report."""
        by_severity = {}
        by_category = {}
        for f in self.findings:
            by_severity[f.severity.value] = by_severity.get(f.severity.value, 0) + 1
            by_category[f.category] = by_category.get(f.category, 0) + 1

        critical = by_severity.get("critical", 0)
        high = by_severity.get("high", 0)

        if critical > 0:
            risk = "CRITICAL"
        elif high > 0:
            risk = "HIGH"
        elif by_severity.get("medium", 0) > 0:
            risk = "MEDIUM"
        else:
            risk = "LOW"

        return {
            "total_findings": len(self.findings),
            "by_severity": by_severity,
            "by_category": by_category,
            "risk_level": risk,
            "findings": [
                {
                    "title": f.title,
                    "severity": f.severity.value,
                    "category": f.category,
                    "file": f.file,
                    "line": f.line,
                    "description": f.description,
                    "remediation": f.remediation,
                }
                for f in self.findings
            ],
        }
