"""Capstone: Security review for the clinic system.

Comprehensive security checklist, vulnerability scanning config,
and hardening verification for the deployed system.
"""
import json
import re
from dataclasses import dataclass, field
from enum import Enum


class Severity(Enum):
    CRITICAL = "critical"
    HIGH = "high"
    MEDIUM = "medium"
    LOW = "low"
    INFO = "info"


class Category(Enum):
    AUTHENTICATION = "authentication"
    AUTHORIZATION = "authorization"
    INPUT_VALIDATION = "input_validation"
    CRYPTOGRAPHY = "cryptography"
    SESSION_MANAGEMENT = "session_management"
    API_SECURITY = "api_security"
    INFRASTRUCTURE = "infrastructure"
    DEPENDENCIES = "dependencies"
    LOGGING = "logging"
    COMPLIANCE = "compliance"


@dataclass
class SecurityFinding:
    """A security finding from the review."""
    id: str
    title: str
    category: Category
    severity: Severity
    description: str
    recommendation: str
    cwe: str = ""
    owasp: str = ""
    status: str = "open"  # open, fixed, accepted, false_positive
    evidence: str = ""

    def to_dict(self) -> dict:
        return {
            "id": self.id, "title": self.title,
            "category": self.category.value, "severity": self.severity.value,
            "description": self.description,
            "recommendation": self.recommendation,
            "cwe": self.cwe, "owasp": self.owasp,
            "status": self.status, "evidence": self.evidence,
        }


@dataclass
class SecurityCheck:
    """A security check item."""
    id: str
    name: str
    category: Category
    check_type: str  # automated, manual, hybrid
    command: str = ""
    expected: str = ""
    severity_if_fail: Severity = Severity.MEDIUM

    def to_dict(self) -> dict:
        return {
            "id": self.id, "name": self.name,
            "category": self.category.value, "check_type": self.check_type,
            "command": self.command, "expected": self.expected,
            "severity_if_fail": self.severity_if_fail.value,
        }


class SecurityChecklist:
    """Security review checklist for the clinic system."""

    @staticmethod
    def get_authentication_checks() -> list[SecurityCheck]:
        return [
            SecurityCheck("AUTH-001", "Password hashing uses Argon2/bcrypt", 
                         Category.AUTHENTICATION, "manual",
                         expected="argon2 or bcrypt, not MD5/SHA1",
                         severity_if_fail=Severity.CRITICAL),
            SecurityCheck("AUTH-002", "JWT tokens use RS256 or ES256",
                         Category.AUTHENTICATION, "automated",
                         command="grep -r 'HS256\\|none' api/ || echo 'OK'",
                         expected="No HS256 or none algorithm",
                         severity_if_fail=Severity.HIGH),
            SecurityCheck("AUTH-003", "MFA/2FA available for admin users",
                         Category.AUTHENTICATION, "manual",
                         expected="TOTP or WebAuthn for admin",
                         severity_if_fail=Severity.HIGH),
            SecurityCheck("AUTH-004", "Account lockout after failed attempts",
                         Category.AUTHENTICATION, "manual",
                         expected="5 attempts → 15min lockout",
                         severity_if_fail=Severity.MEDIUM),
            SecurityCheck("AUTH-005", "Password policy enforced",
                         Category.AUTHENTICATION, "manual",
                         expected="Min 12 chars, complexity",
                         severity_if_fail=Severity.MEDIUM),
            SecurityCheck("AUTH-006", "Password reset tokens expire in 1 hour",
                         Category.AUTHENTICATION, "manual",
                         expected="Token TTL = 3600s",
                         severity_if_fail=Severity.MEDIUM),
        ]

    @staticmethod
    def get_authorization_checks() -> list[SecurityCheck]:
        return [
            SecurityCheck("AUTHZ-001", "RBAC implemented for all resources",
                         Category.AUTHORIZATION, "manual",
                         expected="patient, doctor, admin roles",
                         severity_if_fail=Severity.HIGH),
            SecurityCheck("AUTHZ-002", "IDOR prevention on patient data",
                         Category.AUTHORIZATION, "automated",
                         command="grep -r 'patient_id.*request' api/ || echo 'Check manually'",
                         expected="Object-level authorization checks",
                         severity_if_fail=Severity.CRITICAL),
            SecurityCheck("AUTHZ-003", "API endpoints require authentication",
                         Category.AUTHORIZATION, "automated",
                         command="grep -r 'permission_classes.*AllowAny' api/ || echo 'OK'",
                         expected="Only public endpoints allow anonymous",
                         severity_if_fail=Severity.HIGH),
            SecurityCheck("AUTHZ-004", "Admin endpoints restricted",
                         Category.AUTHORIZATION, "manual",
                         expected="Only admin role can access",
                         severity_if_fail=Severity.CRITICAL),
        ]

    @staticmethod
    def get_input_validation_checks() -> list[SecurityCheck]:
        return [
            SecurityCheck("INPUT-001", "All inputs validated server-side",
                         Category.INPUT_VALIDATION, "manual",
                         expected="No client-side only validation",
                         severity_if_fail=Severity.HIGH),
            SecurityCheck("INPUT-002", "SQL injection prevention",
                         Category.INPUT_VALIDATION, "automated",
                         command="bandit -r api/ -ll",
                         expected="No SQL injection warnings",
                         severity_if_fail=Severity.CRITICAL),
            SecurityCheck("INPUT-003", "XSS prevention via output encoding",
                         Category.INPUT_VALIDATION, "manual",
                         expected="Django templates auto-escape, React JSX",
                         severity_if_fail=Severity.HIGH),
            SecurityCheck("INPUT-004", "File upload validation",
                         Category.INPUT_VALIDATION, "manual",
                         expected="MIME type + extension + size checks",
                         severity_if_fail=Severity.HIGH),
            SecurityCheck("INPUT-005", "SSRF prevention on URL inputs",
                         Category.INPUT_VALIDATION, "manual",
                         expected="URL allowlist or denylist",
                         severity_if_fail=Severity.MEDIUM),
        ]

    @staticmethod
    def get_crypto_checks() -> list[SecurityCheck]:
        return [
            SecurityCheck("CRYPTO-001", "TLS 1.2+ enforced",
                         Category.CRYPTOGRAPHY, "automated",
                         command="echo | openssl s_client -connect clinic.example.com:443 -tls1_2 2>/dev/null | grep 'Protocol'",
                         expected="TLSv1.2 or TLSv1.3",
                         severity_if_fail=Severity.HIGH),
            SecurityCheck("CRYPTO-002", "Strong cipher suites",
                         Category.CRYPTOGRAPHY, "automated",
                         command="testssl.sh clinic.example.com",
                         expected="No weak ciphers",
                         severity_if_fail=Severity.MEDIUM),
            SecurityCheck("CRYPTO-003", "Secrets not in code",
                         Category.CRYPTOGRAPHY, "automated",
                         command="git secrets --scan || trufflehog git file://. --since-commit HEAD~100",
                         expected="No secrets in git history",
                         severity_if_fail=Severity.CRITICAL),
            SecurityCheck("CRYPTO-004", "Database encryption at rest",
                         Category.CRYPTOGRAPHY, "manual",
                         expected="LUKS or cloud encryption",
                         severity_if_fail=Severity.MEDIUM),
        ]

    @staticmethod
    def get_session_checks() -> list[SecurityCheck]:
        return [
            SecurityCheck("SESS-001", "Secure cookie flags",
                         Category.SESSION_MANAGEMENT, "automated",
                         command="curl -I https://clinic.example.com | grep -i 'set-cookie'",
                         expected="HttpOnly, Secure, SameSite=Lax",
                         severity_if_fail=Severity.HIGH),
            SecurityCheck("SESS-002", "Session timeout configured",
                         Category.SESSION_MANAGEMENT, "manual",
                         expected="30min idle, 24h absolute",
                         severity_if_fail=Severity.MEDIUM),
            SecurityCheck("SESS-003", "Session invalidation on logout",
                         Category.SESSION_MANAGEMENT, "manual",
                         expected="Token/session deleted server-side",
                         severity_if_fail=Severity.HIGH),
            SecurityCheck("SESS-004", "JWT refresh token rotation",
                         Category.SESSION_MANAGEMENT, "manual",
                         expected="New refresh token on each use",
                         severity_if_fail=Severity.MEDIUM),
        ]

    @staticmethod
    def get_api_checks() -> list[SecurityCheck]:
        return [
            SecurityCheck("API-001", "Rate limiting on all endpoints",
                         Category.API_SECURITY, "automated",
                         command="for i in {1..100}; do curl -s https://clinic.example.com/api/v1/patients; done | grep -c '429'",
                         expected="429 after threshold",
                         severity_if_fail=Severity.MEDIUM),
            SecurityCheck("API-002", "CORS properly configured",
                         Category.API_SECURITY, "automated",
                         command="curl -H 'Origin: https://evil.com' -I https://clinic.example.com/api/v1/patients",
                         expected="No Access-Control-Allow-Origin for evil.com",
                         severity_if_fail=Severity.HIGH),
            SecurityCheck("API-003", "API versioning in place",
                         Category.API_SECURITY, "manual",
                         expected="/api/v1/ prefix",
                         severity_if_fail=Severity.LOW),
            SecurityCheck("API-004", "Error messages don't leak info",
                         Category.API_SECURITY, "manual",
                         expected="Generic errors, no stack traces",
                         severity_if_fail=Severity.MEDIUM),
        ]

    @staticmethod
    def get_infrastructure_checks() -> list[SecurityCheck]:
        return [
            SecurityCheck("INFRA-001", "Security headers configured",
                         Category.INFRASTRUCTURE, "automated",
                         command="curl -I https://clinic.example.com | grep -i 'x-frame\\|x-content\\|strict-transport\\|content-security'",
                         expected="All security headers present",
                         severity_if_fail=Severity.MEDIUM),
            SecurityCheck("INFRA-002", "Server not exposing version info",
                         Category.INFRASTRUCTURE, "automated",
                         command="curl -I https://clinic.example.com | grep -i 'server'",
                         expected="No version in Server header",
                         severity_if_fail=Severity.LOW),
            SecurityCheck("INFRA-003", "Firewall configured",
                         Category.INFRASTRUCTURE, "manual",
                         expected="Only 22, 80, 443 open",
                         severity_if_fail=Severity.HIGH),
            SecurityCheck("INFRA-004", "SSH hardened",
                         Category.INFRASTRUCTURE, "manual",
                         expected="Key-only auth, no root login",
                         severity_if_fail=Severity.HIGH),
            SecurityCheck("INFRA-005", "Docker containers non-root",
                         Category.INFRASTRUCTURE, "automated",
                         command="docker exec api id | grep -v 'uid=0'",
                         expected="Non-root user",
                         severity_if_fail=Severity.MEDIUM),
            SecurityCheck("INFRA-006", "Database not exposed publicly",
                         Category.INFRASTRUCTURE, "automated",
                         command="nmap -p 5432,27017,6379 clinic.example.com",
                         expected="Ports closed/filtered",
                         severity_if_fail=Severity.CRITICAL),
        ]

    @staticmethod
    def get_dependency_checks() -> list[SecurityCheck]:
        return [
            SecurityCheck("DEP-001", "No known vulnerabilities in dependencies",
                         Category.DEPENDENCIES, "automated",
                         command="safety check && npm audit --audit-level=high",
                         expected="No high/critical CVEs",
                         severity_if_fail=Severity.HIGH),
            SecurityCheck("DEP-002", "Dependencies pinned to specific versions",
                         Category.DEPENDENCIES, "manual",
                         expected="requirements.txt with ==, package-lock.json",
                         severity_if_fail=Severity.MEDIUM),
            SecurityCheck("DEP-003", "No unused dependencies",
                         Category.DEPENDENCIES, "automated",
                         command="depcheck && pip-autoremove",
                         expected="Minimal dependency tree",
                         severity_if_fail=Severity.LOW),
        ]

    @staticmethod
    def get_logging_checks() -> list[SecurityCheck]:
        return [
            SecurityCheck("LOG-001", "Security events logged",
                         Category.LOGGING, "manual",
                         expected="Login, logout, failed auth, admin actions",
                         severity_if_fail=Severity.MEDIUM),
            SecurityCheck("LOG-002", "Logs don't contain sensitive data",
                         Category.LOGGING, "manual",
                         expected="No passwords, tokens, PII in logs",
                         severity_if_fail=Severity.HIGH),
            SecurityCheck("LOG-003", "Log retention policy",
                         Category.LOGGING, "manual",
                         expected="90 days for security logs",
                         severity_if_fail=Severity.LOW),
            SecurityCheck("LOG-004", "Centralized logging",
                         Category.LOGGING, "manual",
                         expected="ELK or similar",
                         severity_if_fail=Severity.MEDIUM),
        ]

    @staticmethod
    def get_compliance_checks() -> list[SecurityCheck]:
        return [
            SecurityCheck("COMP-001", "GDPR compliance for patient data",
                         Category.COMPLIANCE, "manual",
                         expected="Data export, deletion, consent",
                         severity_if_fail=Severity.HIGH),
            SecurityCheck("COMP-002", "HIPAA compliance (if US)",
                         Category.COMPLIANCE, "manual",
                         expected="BAA, encryption, access controls",
                         severity_if_fail=Severity.CRITICAL),
            SecurityCheck("COMP-003", "Data retention policy",
                         Category.COMPLIANCE, "manual",
                         expected="Medical records: 7 years",
                         severity_if_fail=Severity.MEDIUM),
            SecurityCheck("COMP-004", "Privacy policy published",
                         Category.COMPLIANCE, "manual",
                         expected="Clear data usage explanation",
                         severity_if_fail=Severity.LOW),
        ]

    @staticmethod
    def get_all_checks() -> list[SecurityCheck]:
        """Get all security checks."""
        all_checks = []
        all_checks.extend(SecurityChecklist.get_authentication_checks())
        all_checks.extend(SecurityChecklist.get_authorization_checks())
        all_checks.extend(SecurityChecklist.get_input_validation_checks())
        all_checks.extend(SecurityChecklist.get_crypto_checks())
        all_checks.extend(SecurityChecklist.get_session_checks())
        all_checks.extend(SecurityChecklist.get_api_checks())
        all_checks.extend(SecurityChecklist.get_infrastructure_checks())
        all_checks.extend(SecurityChecklist.get_dependency_checks())
        all_checks.extend(SecurityChecklist.get_logging_checks())
        all_checks.extend(SecurityChecklist.get_compliance_checks())
        return all_checks


class SecurityScanner:
    """Run automated security scans."""

    @staticmethod
    def scan_headers(url: str = "https://clinic.example.com") -> list[SecurityFinding]:
        """Check security headers."""
        findings = []
        
        # This would run in real environment
        # For testing, we simulate findings
        
        required_headers = {
            "Strict-Transport-Security": Severity.HIGH,
            "Content-Security-Policy": Severity.MEDIUM,
            "X-Frame-Options": Severity.MEDIUM,
            "X-Content-Type-Options": Severity.LOW,
            "Referrer-Policy": Severity.LOW,
        }
        
        # Simulate missing headers
        missing = ["Content-Security-Policy", "Referrer-Policy"]
        for header in missing:
            findings.append(SecurityFinding(
                id=f"HDR-{header[:3].upper()}",
                title=f"Missing {header} header",
                category=Category.INFRASTRUCTURE,
                severity=required_headers.get(header, Severity.MEDIUM),
                description=f"The {header} security header is not set",
                recommendation=f"Add {header} header in Nginx config",
                cwe="CWE-693",
            ))
        
        return findings

    @staticmethod
    def scan_dependencies(requirements: str) -> list[SecurityFinding]:
        """Check for vulnerable dependencies."""
        findings = []
        
        # Simulate vulnerable packages
        vulnerable = {
            "django": ("2.2", "3.2.20", Severity.HIGH, "CVE-2023-XXXX"),
            "requests": ("2.25", "2.31.0", Severity.MEDIUM, "CVE-2023-YYYY"),
        }
        
        for package, (current, fixed, severity, cve) in vulnerable.items():
            if package in requirements:
                findings.append(SecurityFinding(
                    id=f"DEP-{package.upper()[:3]}",
                    title=f"Vulnerable {package} version",
                    category=Category.DEPENDENCIES,
                    severity=severity,
                    description=f"{package} {current} has known vulnerabilities",
                    recommendation=f"Upgrade to {fixed} or later",
                    cwe="CWE-1104",
                ))
        
        return findings

    @staticmethod
    def scan_code_patterns(code: str) -> list[SecurityFinding]:
        """Scan for common security anti-patterns."""
        findings = []
        
        patterns = [
            (r'eval\s*\(', "Use of eval()", Severity.HIGH, "CWE-95"),
            (r'exec\s*\(', "Use of exec()", Severity.HIGH, "CWE-95"),
            (r'pickle\.loads?\s*\(', "Unsafe pickle deserialization", Severity.CRITICAL, "CWE-502"),
            (r'os\.system\s*\(', "Command injection via os.system", Severity.HIGH, "CWE-78"),
            (r'subprocess\.call\s*\([^)]*shell\s*=\s*True', "Shell=True in subprocess", Severity.MEDIUM, "CWE-78"),
            (r'\.format\s*\(.*request\.', "String formatting with user input", Severity.MEDIUM, "CWE-134"),
            (r'%s.*%.*request\.', "String formatting with user input", Severity.MEDIUM, "CWE-134"),
            (r'password\s*=\s*["\'][^"\']+["\']', "Hardcoded password", Severity.CRITICAL, "CWE-798"),
            (r'secret\s*=\s*["\'][^"\']+["\']', "Hardcoded secret", Severity.CRITICAL, "CWE-798"),
            (r'token\s*=\s*["\'][^"\']+["\']', "Hardcoded token", Severity.CRITICAL, "CWE-798"),
            (r'verify\s*=\s*False', "SSL verification disabled", Severity.HIGH, "CWE-295"),
            (r'allow_redirects\s*=\s*False.*requests\.', "Redirects disabled", Severity.LOW, "CWE-601"),
        ]
        
        for pattern, title, severity, cwe in patterns:
            matches = re.findall(pattern, code, re.IGNORECASE)
            if matches:
                findings.append(SecurityFinding(
                    id=f"CODE-{len(findings)+1:03d}",
                    title=title,
                    category=Category.INPUT_VALIDATION,
                    severity=severity,
                    description=f"Found {len(matches)} occurrence(s) of {title}",
                    recommendation="Review and fix the identified issues",
                    cwe=cwe,
                    evidence=str(matches[:3]),
                ))
        
        return findings


class SecurityReport:
    """Generate security review report."""

    def __init__(self):
        self.findings: list[SecurityFinding] = []
        self.checks_passed: list[str] = []
        self.checks_failed: list[str] = []

    def add_finding(self, finding: SecurityFinding) -> None:
        self.findings.append(finding)

    def mark_check(self, check_id: str, passed: bool) -> None:
        if passed:
            self.checks_passed.append(check_id)
        else:
            self.checks_failed.append(check_id)

    def get_score(self) -> dict:
        """Calculate security score."""
        critical = sum(1 for f in self.findings if f.severity == Severity.CRITICAL and f.status == "open")
        high = sum(1 for f in self.findings if f.severity == Severity.HIGH and f.status == "open")
        medium = sum(1 for f in self.findings if f.severity == Severity.MEDIUM and f.status == "open")
        low = sum(1 for f in self.findings if f.severity == Severity.LOW and f.status == "open")
        
        total_checks = len(self.checks_passed) + len(self.checks_failed)
        passed_checks = len(self.checks_passed)
        check_score = (passed_checks / total_checks * 100) if total_checks else 0
        
        # Penalty for open findings
        penalty = critical * 20 + high * 10 + medium * 5 + low * 2
        final_score = max(0, check_score - penalty)
        
        return {
            "score": round(final_score, 1),
            "grade": self._score_to_grade(final_score),
            "total_checks": total_checks,
            "passed_checks": passed_checks,
            "failed_checks": len(self.checks_failed),
            "open_findings": {
                "critical": critical, "high": high,
                "medium": medium, "low": low,
            },
        }

    @staticmethod
    def _score_to_grade(score: float) -> str:
        if score >= 90: return "A"
        if score >= 80: return "B"
        if score >= 70: return "C"
        if score >= 60: return "D"
        return "F"

    def generate_summary(self) -> dict:
        """Generate executive summary."""
        score = self.get_score()
        return {
            "overall_score": score["score"],
            "grade": score["grade"],
            "total_findings": len(self.findings),
            "open_findings": sum(1 for f in self.findings if f.status == "open"),
            "fixed_findings": sum(1 for f in self.findings if f.status == "fixed"),
            "checks_passed": score["passed_checks"],
            "checks_failed": score["failed_checks"],
            "recommendation": self._get_recommendation(score),
        }

    @staticmethod
    def _get_recommendation(score: dict) -> str:
        if score["grade"] == "A":
            return "System meets security requirements. Continue monitoring."
        elif score["grade"] == "B":
            return "Minor issues found. Address medium/low findings within 30 days."
        elif score["grade"] == "C":
            return "Significant issues found. Prioritize high/critical findings."
        else:
            return "Critical security issues. Immediate remediation required."
