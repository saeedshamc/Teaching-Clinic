"""OWASP API Security Top 10 (2023) reference + analyzer."""
from dataclasses import dataclass
from enum import Enum

class OWASP_API(Enum):
    API1_BROKEN_OBJECT_LEVEL_AUTH = "API1:2023 – Broken Object Level Authorization"
    API2_BROKEN_AUTH = "API2:2023 – Broken Authentication"
    API3_BROKEN_OBJECT_PROPERTY_LEVEL_AUTH = "API3:2023 – Broken Object Property Level Authorization"
    API4_UNRESTRICTED_RESOURCE_CONSUMPTION = "API4:2023 – Unrestricted Resource Consumption"
    API5_BROKEN_FUNCTION_LEVEL_AUTH = "API5:2023 – Broken Function Level Authorization"
    API6_UNRESTRICTED_ACCESS_TO_SENSITIVE_BUSINESS_FLOWS = "API6:2023 – Unrestricted Access to Sensitive Business Flows"
    API7_SSRF = "API7:2023 – Server Side Request Forgery"
    API8_SECURITY_MISCONFIGURATION = "API8:2023 – Security Misconfiguration"
    API9_IMPROPER_INVENTORY_MANAGEMENT = "API9:2023 – Improper Inventory Management"
    API10_UNSAFE_CONSUMPTION_OF_APIS = "API10:2023 – Unsafe Consumption of APIs"

@dataclass
class APIVuln:
    api: OWASP_API
    endpoint: str
    description: str
    severity: str
    example: str
    remediation: str

# API vulnerability database
API_VULN_DB = [
    APIVuln(OWASP_API.API1_BROKEN_OBJECT_LEVEL_AUTH, "GET /api/users/{id}",
            "User can access other users' data by changing ID",
            "CRITICAL",
            "GET /api/users/123 → returns user 123's data regardless of auth",
            "Check object ownership on every request"),
    APIVuln(OWASP_API.API2_BROKEN_AUTH, "POST /api/auth/login",
            "Weak authentication allows credential stuffing",
            "HIGH",
            "No rate limiting on login endpoint",
            "Implement MFA, rate limiting, account lockout"),
    APIVuln(OWASP_API.API3_BROKEN_OBJECT_PROPERTY_LEVEL_AUTH, "PATCH /api/users/{id}",
            "User can modify properties they shouldn't (e.g., role)",
            "HIGH",
            "PATCH {\"role\": \"admin\"} on own profile",
            "Allowlist writable properties per role"),
    APIVuln(OWASP_API.API4_UNRESTRICTED_RESOURCE_CONSUMPTION, "GET /api/reports",
            "No limits on expensive operations",
            "HIGH",
            "Generate 1000-page PDF report repeatedly",
            "Rate limit, pagination, async processing"),
    APIVuln(OWASP_API.API5_BROKEN_FUNCTION_LEVEL_AUTH, "DELETE /api/admin/users",
            "Regular user can access admin functions",
            "CRITICAL",
            "DELETE /api/admin/users/123 as regular user",
            "Check function-level permissions server-side"),
    APIVuln(OWASP_API.API6_UNRESTRICTED_ACCESS_TO_SENSITIVE_BUSINESS_FLOWS, "POST /api/checkout",
            "Automated abuse of business flows (coupon abuse, scalping)",
            "MEDIUM",
            "Bot creates 1000 accounts to use signup coupon",
            "Rate limit per user/IP, CAPTCHA, behavioral analysis"),
    APIVuln(OWASP_API.API7_SSRF, "POST /api/fetch-url",
            "Server fetches arbitrary URLs",
            "HIGH",
            "POST {\"url\": \"http://169.254.169.254/\"}",
            "URL whitelist, block internal IPs"),
    APIVuln(OWASP_API.API8_SECURITY_MISCONFIGURATION, "GET /api/health",
            "Exposed debug info, verbose errors, default configs",
            "MEDIUM",
            "GET /api/debug returns stack traces",
            "Disable debug, generic errors, security headers"),
    APIVuln(OWASP_API.API9_IMPROPER_INVENTORY_MANAGEMENT, "GET /api/v0/users",
            "Old/unused API versions still accessible",
            "MEDIUM",
            "Deprecated /api/v0 still live with known vulns",
            "Inventory all endpoints, deprecate old versions"),
    APIVuln(OWASP_API.API10_UNSAFE_CONSUMPTION_OF_APIS, "POST /api/integrations",
            "Consuming third-party APIs without validation",
            "MEDIUM",
            "Trusting external API response without schema validation",
            "Validate responses, timeout, retry limits"),
]

def analyze_api_endpoint(method: str, path: str, auth_required: bool = True,
                         rate_limited: bool = True, ownership_check: bool = True) -> list[dict]:
    """Analyze API endpoint for security issues."""
    issues = []
    path_lower = path.lower()

    # API1: Object-level auth
    if any(x in path_lower for x in ["/users/", "/patients/", "/records/"]) and not ownership_check:
        issues.append({"api": "API1", "severity": "CRITICAL", "issue": "No object-level authorization"})

    # API2: Broken auth
    if "auth" in path_lower or "login" in path_lower:
        if not rate_limited:
            issues.append({"api": "API2", "severity": "HIGH", "issue": "No rate limiting on auth endpoint"})
        if not auth_required:
            issues.append({"api": "API2", "severity": "MEDIUM", "issue": "Auth endpoint accessible without auth"})

    # API4: Resource consumption
    if any(x in path_lower for x in ["/report", "/export", "/generate", "/search"]) and not rate_limited:
        issues.append({"api": "API4", "severity": "HIGH", "issue": "No rate limit on expensive operation"})

    # API5: Function-level auth
    if any(x in path_lower for x in ["/admin", "/delete", "/manage"]) and not auth_required:
        issues.append({"api": "API5", "severity": "CRITICAL", "issue": "Admin function without auth"})

    # API7: SSRF
    if any(x in path_lower for x in ["/fetch", "/proxy", "/url", "/webhook"]) and not rate_limited:
        issues.append({"api": "API7", "severity": "HIGH", "issue": "Potential SSRF - no URL validation"})

    # API8: Misconfiguration
    if any(x in path_lower for x in ["/debug", "/test", "/dev", "/health"]) and auth_required:
        issues.append({"api": "API8", "severity": "LOW", "issue": "Debug endpoint may leak info"})

    return issues

def api_security_report(endpoints: list[dict]) -> dict:
    """Generate security report for API endpoints."""
    all_issues = []
    for ep in endpoints:
        issues = analyze_api_endpoint(
            ep.get("method", "GET"),
            ep.get("path", ""),
            ep.get("auth_required", True),
            ep.get("rate_limited", True),
            ep.get("ownership_check", True),
        )
        for issue in issues:
            issue["endpoint"] = f"{ep.get('method', 'GET')} {ep.get('path', '')}"
        all_issues.extend(issues)

    severity_counts = {}
    for i in all_issues:
        severity_counts[i["severity"]] = severity_counts.get(i["severity"], 0) + 1

    return {
        "total_issues": len(all_issues),
        "severity_breakdown": severity_counts,
        "issues": all_issues,
    }
