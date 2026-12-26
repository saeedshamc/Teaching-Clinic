"""Supply chain security: dependency auditing, SBOM, integrity verification."""
import json, hashlib, re, time
from dataclasses import dataclass, field
from enum import Enum
import subprocess
import sys

class Severity(Enum):
    CRITICAL = "critical"
    HIGH = "high"
    MEDIUM = "medium"
    LOW = "low"
    INFO = "info"

@dataclass
class Vulnerability:
    package: str
    version: str
    cve: str
    severity: Severity
    description: str
    fixed_version: str = None

@dataclass
class Dependency:
    name: str
    version: str
    license: str = None
    is_direct: bool = True
    checksum: str = None
    source: str = "pypi"  # pypi, npm, github

class DependencyAuditor:
    """Audit dependencies for vulnerabilities and risks."""

    # Known vulnerable versions (simplified — real impl uses OSV/NVD API)
    KNOWN_VULNS = {
        "requests": {"<2.31.0": "CVE-2023-32681", "<2.32.0": "CVE-2024-35195"},
        "django": {"<4.2.14": "CVE-2024-27351", "<5.0.6": "CVE-2024-38875"},
        "urllib3": {"<2.0.7": "CVE-2023-45803"},
        "cryptography": {"<42.0.4": "CVE-2024-26130"},
        "pillow": {"<10.3.0": "CVE-2024-28219"},
    }

    @staticmethod
    def version_lt(v1: str, v2: str) -> bool:
        """Compare versions: is v1 < v2?"""
        def parse(v):
            return [int(x) for x in re.findall(r'\d+', v)]
        p1, p2 = parse(v1), parse(v2)
        for i in range(max(len(p1), len(p2))):
            n1 = p1[i] if i < len(p1) else 0
            n2 = p2[i] if i < len(p2) else 0
            if n1 != n2:
                return n1 < n2
        return False

    @staticmethod
    def audit_dependency(dep: Dependency) -> list[Vulnerability]:
        """Check single dependency for known vulnerabilities."""
        vulns = []
        name_lower = dep.name.lower()
        if name_lower in DependencyAuditor.KNOWN_VULNS:
            for version_range, cve in DependencyAuditor.KNOWN_VULNS[name_lower].items():
                if version_range.startswith("<"):
                    max_v = version_range[1:]
                    if DependencyAuditor.version_lt(dep.version, max_v):
                        vulns.append(Vulnerability(
                            package=dep.name,
                            version=dep.version,
                            cve=cve,
                            severity=Severity.HIGH,
                            description=f"Known vulnerability {cve}",
                            fixed_version=max_v,
                        ))
        return vulns

    @staticmethod
    def audit_dependencies(deps: list[Dependency]) -> dict:
        """Audit all dependencies."""
        all_vulns = []
        for dep in deps:
            all_vulns.extend(DependencyAuditor.audit_dependency(dep))
        by_severity = {}
        for v in all_vulns:
            by_severity[v.severity.value] = by_severity.get(v.severity.value, 0) + 1
        return {
            "total_dependencies": len(deps),
            "vulnerabilities": [
                {"package": v.package, "version": v.version, "cve": v.cve,
                 "severity": v.severity.value, "fixed": v.fixed_version}
                for v in all_vulns
            ],
            "summary": by_severity,
            "safe": len(all_vulns) == 0,
        }

class LicenseChecker:
    """Check dependency licenses for compliance."""

    RISKY_LICENSES = ["GPL-3.0", "AGPL-3.0", "SSPL", "Commons-Clause"]
    REVIEW_LICENSES = ["LGPL", "MPL", "EPL", "CDDL"]
    SAFE_LICENSES = ["MIT", "Apache-2.0", "BSD", "ISC", "Unlicense"]

    @staticmethod
    def check_license(license_name: str) -> dict:
        """Check license risk level."""
        if not license_name:
            return {"license": "UNKNOWN", "risk": "high", "action": "review required"}
        lic_upper = license_name.upper()
        for lic in LicenseChecker.RISKY_LICENSES:
            if lic.upper() in lic_upper:
                return {"license": license_name, "risk": "high", "action": "legal review required"}
        for lic in LicenseChecker.REVIEW_LICENSES:
            if lic.upper() in lic_upper:
                return {"license": license_name, "risk": "medium", "action": "review recommended"}
        for lic in LicenseChecker.SAFE_LICENSES:
            if lic.upper() in lic_upper:
                return {"license": license_name, "risk": "low", "action": "ok"}
        return {"license": license_name, "risk": "medium", "action": "verify license terms"}

class SBOMGenerator:
    """Generate Software Bill of Materials."""

    @staticmethod
    def generate_sbom(deps: list[Dependency], format: str = "cyclonedx") -> dict:
        """Generate SBOM in CycloneDX or SPDX format."""
        if format == "cyclonedx":
            return {
                "bomFormat": "CycloneDX",
                "specVersion": "1.5",
                "version": 1,
                "metadata": {"timestamp": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())},
                "components": [
                    {
                        "type": "library",
                        "name": d.name,
                        "version": d.version,
                        "purl": f"pkg:{d.source}/{d.name}@{d.version}",
                        "licenses": [{"license": {"name": d.license}}] if d.license else [],
                    }
                    for d in deps
                ],
            }
        elif format == "spdx":
            return {
                "spdxVersion": "SPDX-2.3",
                "dataLicense": "CC0-1.0",
                "SPDXID": "SPDXRef-DOCUMENT",
                "name": "project-sbom",
                "packages": [
                    {
                        "name": d.name,
                        "versionInfo": d.version,
                        "licenseDeclared": d.license or "NOASSERTION",
                        "externalRefs": [{
                            "referenceCategory": "PACKAGE-MANAGER",
                            "referenceType": "purl",
                            "referenceLocator": f"pkg:{d.source}/{d.name}@{d.version}",
                        }],
                    }
                    for d in deps
                ],
            }
        raise ValueError(f"Unknown format: {format}")

class IntegrityVerifier:
    """Verify package integrity (checksums, signatures)."""

    @staticmethod
    def verify_checksum(content: bytes, expected_hash: str, algorithm: str = "sha256") -> bool:
        """Verify content against expected checksum."""
        h = hashlib.new(algorithm)
        h.update(content)
        return h.hexdigest() == expected_hash

    @staticmethod
    def compute_checksum(content: bytes, algorithm: str = "sha256") -> str:
        """Compute checksum of content."""
        h = hashlib.new(algorithm)
        h.update(content)
        return h.hexdigest()

class TyposquatDetector:
    """Detect typosquatting attacks in package names."""

    # Common typosquat patterns
    SUSPICIOUS_PATTERNS = [
        r"requests?-[a-z]",      # requests-evil
        r"[a-z]-requests?",      # evil-requests
        r"django[-_][a-z]",      # django-extra
        r"flask[-_][a-z]",       # flask-helper
        r"lodash[._-]",          # lodash.fake
        r"react[-_][a-z]",       # react-dom-fake
    ]

    @staticmethod
    def check_name(name: str, known_packages: list[str]) -> dict:
        """Check if package name looks suspicious."""
        name_lower = name.lower()
        issues = []
        # Check for known packages
        for known in known_packages:
            known_lower = known.lower()
            if name_lower == known_lower:
                return {"name": name, "suspicious": False, "reason": "exact match"}
            # Check for typosquat: edit distance 1-2
            if TyposquatDetector._edit_distance(name_lower, known_lower) <= 2:
                if len(name_lower) > 4:  # Avoid false positives on short names
                    issues.append("Similar to known package '{}'".format(known))
        # Check suspicious patterns
        for pattern in TyposquatDetector.SUSPICIOUS_PATTERNS:
            if re.search(pattern, name_lower):
                issues.append("Matches suspicious pattern: " + pattern)
        return {
            "name": name,
            "suspicious": len(issues) > 0,
            "issues": issues,
        }

    @staticmethod
    def _edit_distance(s1: str, s2: str) -> int:
        """Levenshtein distance."""
        if len(s1) < len(s2):
            return TyposquatDetector._edit_distance(s2, s1)
        if len(s2) == 0:
            return len(s1)
        prev = list(range(len(s2) + 1))
        for i, c1 in enumerate(s1):
            curr = [i + 1]
            for j, c2 in enumerate(s2):
                curr.append(min(
                    prev[j + 1] + 1,
                    curr[j] + 1,
                    prev[j] + (c1 != c2)
                ))
            prev = curr
        return prev[-1]

class SupplyChainAuditor:
    """Comprehensive supply chain security audit."""

    def __init__(self, known_packages: list[str] = None):
        self.known_packages = known_packages or [
            "requests", "django", "flask", "fastapi", "numpy", "pandas",
            "react", "lodash", "express", "axios", "moment", "jquery",
        ]

    def full_audit(self, deps: list[Dependency]) -> dict:
        """Run complete supply chain audit."""
        vuln_report = DependencyAuditor.audit_dependencies(deps)
        license_issues = []
        typosquat_issues = []

        for dep in deps:
            lic = LicenseChecker.check_license(dep.license)
            if lic["risk"] in ["high", "medium"]:
                license_issues.append({"package": dep.name, "license": lic})
            typo = TyposquatDetector.check_name(dep.name, self.known_packages)
            if typo["suspicious"]:
                typosquat_issues.append(typo)

        return {
            "vulnerabilities": vuln_report,
            "license_issues": license_issues,
            "typosquat_warnings": typosquat_issues,
            "total_issues": (
                len(vuln_report["vulnerabilities"]) +
                len(license_issues) +
                len(typosquat_issues)
            ),
            "recommendation": "review_required" if (
                vuln_report["vulnerabilities"] or
                typosquat_issues or
                any(i["license"]["risk"] == "high" for i in license_issues)
            ) else "acceptable",
        }
