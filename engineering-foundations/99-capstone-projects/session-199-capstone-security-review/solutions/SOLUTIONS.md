# راه‌حل تمرین‌ها — جلسهٔ ۱۹۹

## آسان

### ۱. Backup encryption check

```python
SecurityCheck("BACKUP-001", "Backups are encrypted",
             Category.INFRASTRUCTURE, "manual",
             expected="GPG or cloud KMS encryption",
             severity_if_fail=Severity.HIGH)
```

### ۲. innerHTML detection

```python
# Add to patterns list in scan_code_patterns
(r'\.innerHTML\s*=', "Use of innerHTML (XSS risk)", Severity.HIGH, "CWE-79"),
(r'document\.write\s*\(', "Use of document.write (XSS risk)", Severity.MEDIUM, "CWE-79"),
```

### ۳. export_json

```python
def export_json(self) -> str:
    return json.dumps({
        "findings": [f.to_dict() for f in self.findings],
        "score": self.get_score(),
        "summary": self.generate_summary(),
    }, indent=2)
```

## متوسط

### ۴. PenetrationTestPlan

```python
class PenetrationTestPlan:
    OWASP_TESTS = {
        "A01": "Broken Access Control - test IDOR, privilege escalation",
        "A02": "Cryptographic Failures - test weak TLS, hardcoded secrets",
        "A03": "Injection - test SQLi, NoSQLi, command injection",
        "A04": "Insecure Design - test business logic flaws",
        "A05": "Security Misconfiguration - test headers, CORS, debug mode",
        "A06": "Vulnerable Components - test known CVEs",
        "A07": "Auth Failures - test brute force, session fixation",
        "A08": "Data Integrity - test deserialization, CI/CD",
        "A09": "Logging Failures - test log injection, missing logs",
        "A10": "SSRF - test URL fetching, internal network access",
    }
```

### ۵. Nmap parser

```python
def parse_nmap_output(output: str) -> list[dict]:
    ports = []
    for line in output.split("\n"):
        if "open" in line and "/tcp" in line:
            parts = line.split()
            port = parts[0].split("/")[0]
            service = parts[-1] if parts else "unknown"
            ports.append({"port": port, "service": service, "state": "open"})
    return ports
```

### ۶. ComplianceChecker

```python
class ComplianceChecker:
    GDPR_CHECKS = [
        ("data_export", "User can export all personal data", Severity.HIGH),
        ("data_deletion", "User can request data deletion", Severity.HIGH),
        ("consent_management", "Explicit consent for data processing", Severity.HIGH),
        ("privacy_policy", "Privacy policy accessible", Severity.MEDIUM),
        ("data_retention", "Retention policy defined and enforced", Severity.MEDIUM),
    ]
```

## سخت

### ۷. VulnerabilityPrioritizer

```python
class VulnerabilityPrioritizer:
    def prioritize(self, findings: list[SecurityFinding]) -> list[SecurityFinding]:
        # Score = severity_weight × business_impact × exploitability
        severity_weights = {"critical": 10, "high": 7, "medium": 4, "low": 1, "info": 0}
        
        def score(f):
            return severity_weights.get(f.severity.value, 0)
        
        return sorted(findings, key=score, reverse=True)
```

### ۸. SecurityDashboard

```python
class SecurityDashboard:
    def generate(self, report: SecurityReport) -> dict:
        by_category = {}
        for f in report.findings:
            cat = f.category.value
            by_category.setdefault(cat, []).append(f)
        return {
            "score": report.get_score(),
            "by_category": by_category,
            "by_severity": self._group_by_severity(report.findings),
        }
```

### ۹. RemediationTracker

```python
class RemediationTracker:
    SLAS = {"critical": 7, "high": 30, "medium": 90, "low": 180}  # days
    
    def __init__(self):
        self.findings = {}
        self.sla_violations = []
    
    def track(self, finding: SecurityFinding):
        self.findings[finding.id] = {
            "finding": finding,
            "detected": datetime.now(),
            "sla_days": self.SLAS.get(finding.severity.value, 90),
            "status": "open",
        }
    
    def check_sla(self):
        now = datetime.now()
        for fid, data in self.findings.items():
            if data["status"] == "open":
                days_open = (now - data["detected"]).days
                if days_open > data["sla_days"]:
                    self.sla_violations.append(fid)
```
