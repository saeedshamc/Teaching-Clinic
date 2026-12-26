"""OWASP Top 10 (2021) reference + vulnerability classifier."""
from dataclasses import dataclass
from enum import Enum

class OWASP2021(Enum):
    A01_BROKEN_ACCESS_CONTROL = "A01:2021 – Broken Access Control"
    A02_CRYPTOGRAPHIC_FAILURES = "A02:2021 – Cryptographic Failures"
    A03_INJECTION = "A03:2021 – Injection"
    A04_INSECURE_DESIGN = "A04:2021 – Insecure Design"
    A05_SECURITY_MISCONFIGURATION = "A05:2021 – Security Misconfiguration"
    A06_VULNERABLE_COMPONENTS = "A06:2021 – Vulnerable and Outdated Components"
    A07_AUTH_FAILURES = "A07:2021 – Identification and Authentication Failures"
    A08_SOFTWARE_INTEGRITY = "A08:2021 – Software and Data Integrity Failures"
    A09_LOGGING_FAILURES = "A09:2021 – Security Logging and Monitoring Failures"
    A10_SSRF = "A10:2021 – Server-Side Request Forgery"

@dataclass
class VulnPattern:
    owasp: OWASP2021
    name: str
    patterns: list[str]  # code patterns that indicate this vuln
    severity: str        # critical | high | medium | low
    example: str

# Vulnerability pattern database
VULN_DB = [
    VulnPattern(OWASP2021.A01_BROKEN_ACCESS_CONTROL, "IDOR", [
        "request.GET['id']", "params.id", "user_id from request",
        "no permission check", "missing @login_required",
    ], "high", "GET /api/users/123 returns another user's data"),
    VulnPattern(OWASP2021.A02_CRYPTOGRAPHIC_FAILURES, "Weak Crypto", [
        "md5(", "sha1(", "base64", "password =", "DES", "ECB mode",
    ], "high", "Passwords hashed with MD5"),
    VulnPattern(OWASP2021.A03_INJECTION, "SQL Injection", [
        "execute(f\"", "execute(f'", "execute(query +", "execute(\"select", "execute('select", "raw(",
        "cursor.execute(query +", "raw(",
    ], "critical", "SELECT * FROM users WHERE id=' + user_input"),
    VulnPattern(OWASP2021.A03_INJECTION, "Command Injection", [
        "os.system(", "subprocess.call(shell=True)", "eval(", "exec(",
    ], "critical", "os.system('ping ' + user_input)"),
    VulnPattern(OWASP2021.A04_INSECURE_DESIGN, "Missing Rate Limit", [
        "no throttle", "unlimited", "no captcha", "no lockout",
    ], "medium", "Login endpoint with no rate limiting"),
    VulnPattern(OWASP2021.A05_SECURITY_MISCONFIGURATION, "Debug Mode", [
        "DEBUG = True", "debug=True", "verbose errors", "stack trace",
        "default password", "admin/admin",
    ], "high", "Django DEBUG=True in production"),
    VulnPattern(OWASP2021.A05_SECURITY_MISCONFIGURATION, "Missing Headers", [
        "no CSP", "no HSTS", "no X-Frame", "permissive CORS",
    ], "medium", "No security headers configured"),
    VulnPattern(OWASP2021.A06_VULNERABLE_COMPONENTS, "Outdated Dep", [
        "django<", "requests<", "old version", "unpatched", "CVE-",
    ], "high", "Using Django 2.x with known CVEs"),
    VulnPattern(OWASP2021.A07_AUTH_FAILURES, "Weak Password", [
        "password123", "admin", "123456", "no password policy",
        "no MFA", "no lockout", "no password reset",
    ], "high", "No password complexity requirements"),
    VulnPattern(OWASP2021.A07_AUTH_FAILURES, "Session Issues", [
        "no timeout", "no rotation", "predictable session",
        "no Secure flag", "no HttpOnly", "no SameSite",
    ], "medium", "Session cookie without HttpOnly"),
    VulnPattern(OWASP2021.A08_SOFTWARE_INTEGRITY, "Unsigned Update", [
        "no checksum", "no signature", "auto-update",
        "untrusted source", "no integrity check",
    ], "medium", "Auto-update without signature verification"),
    VulnPattern(OWASP2021.A09_LOGGING_FAILURES, "No Audit Log", [
        "no logging", "print(", "console.log", "no audit",
        "no monitoring", "no alert",
    ], "medium", "Authentication events not logged"),
    VulnPattern(OWASP2021.A10_SSRF, "SSRF", [
        "requests.get(user", "urllib.urlopen(", "fetch(url)",
        "http-concat", "internal IP", "localhost", "127.0.0.1",
        "169.254", "metadata",
    ], "high", "fetch(user_provided_url) without validation"),
]

def scan_code(code: str) -> list[dict]:
    """Scan code for OWASP vulnerability patterns."""
    findings = []
    code_lower = code.lower()
    for pattern in VULN_DB:
        for p in pattern.patterns:
            if p.lower() in code_lower:
                findings.append({
                    "owasp": pattern.owasp.value,
                    "name": pattern.name,
                    "pattern": p,
                    "severity": pattern.severity,
                    "example": pattern.example,
                })
                break  # one finding per pattern type
    return sorted(findings, key=lambda x: {"critical":0,"high":1,"medium":2,"low":3}[x["severity"]])

def owasp_summary(findings: list[dict]) -> dict:
    """Group findings by OWASP category."""
    summary = {}
    for f in findings:
        cat = f["owasp"].split(":")[0]
        summary[cat] = summary.get(cat, 0) + 1
    return summary
