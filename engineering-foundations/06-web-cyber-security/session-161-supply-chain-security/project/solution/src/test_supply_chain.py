import sys, os, json, hashlib; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from supply_chain import *

def test_version_comparison():
    assert DependencyAuditor.version_lt("1.0.0", "2.0.0")
    assert DependencyAuditor.version_lt("1.2.3", "1.2.4")
    assert not DependencyAuditor.version_lt("2.0.0", "1.0.0")
    assert DependencyAuditor.version_lt("1.0", "1.0.1")

def test_audit_vulnerable_dep():
    dep = Dependency(name="requests", version="2.30.0", license="Apache-2.0")
    vulns = DependencyAuditor.audit_dependency(dep)
    assert len(vulns) > 0
    assert any("CVE" in v.cve for v in vulns)

def test_audit_safe_dep():
    dep = Dependency(name="requests", version="2.32.0", license="Apache-2.0")
    vulns = DependencyAuditor.audit_dependency(dep)
    assert len(vulns) == 0

def test_audit_all_deps():
    deps = [
        Dependency(name="requests", version="2.30.0"),
        Dependency(name="django", version="4.2.14"),
        Dependency(name="numpy", version="1.26.0"),
    ]
    result = DependencyAuditor.audit_dependencies(deps)
    assert result["total_dependencies"] == 3
    assert result["vulnerabilities"]
    assert not result["safe"]

def test_license_check():
    assert LicenseChecker.check_license("MIT")["risk"] == "low"
    assert LicenseChecker.check_license("GPL-3.0")["risk"] == "high"
    assert LicenseChecker.check_license("Apache-2.0")["risk"] == "low"
    assert LicenseChecker.check_license(None)["risk"] == "high"

def test_sbom_cyclonedx():
    deps = [Dependency(name="requests", version="2.32.0", license="Apache-2.0")]
    sbom = SBOMGenerator.generate_sbom(deps, "cyclonedx")
    assert sbom["bomFormat"] == "CycloneDX"
    assert len(sbom["components"]) == 1
    assert sbom["components"][0]["name"] == "requests"

def test_sbom_spdx():
    deps = [Dependency(name="django", version="5.0.0", license="BSD-3-Clause")]
    sbom = SBOMGenerator.generate_sbom(deps, "spdx")
    assert sbom["spdxVersion"] == "SPDX-2.3"
    assert len(sbom["packages"]) == 1

def test_checksum_verify():
    data = b"hello world"
    checksum = IntegrityVerifier.compute_checksum(data)
    assert IntegrityVerifier.verify_checksum(data, checksum)
    assert not IntegrityVerifier.verify_checksum(data, "wrong_hash")

def test_typosquat_detection():
    known = ["requests", "django", "flask", "numpy"]
    result = TyposquatDetector.check_name("requests", known)
    assert not result["suspicious"]
    result2 = TyposquatDetector.check_name("requestss", known)
    assert result2["suspicious"] or len(result2.get("issues", [])) > 0

def test_supply_chain_audit():
    auditor = SupplyChainAuditor()
    deps = [
        Dependency(name="requests", version="2.30.0", license="Apache-2.0"),
        Dependency(name="GPL-lib", version="1.0.0", license="GPL-3.0"),
    ]
    result = auditor.full_audit(deps)
    assert result["total_issues"] > 0
    assert result["recommendation"] == "review_required"
    assert len(result["vulnerabilities"]["vulnerabilities"]) > 0
    assert len(result["license_issues"]) > 0
