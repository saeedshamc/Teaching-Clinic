"""Threat modeling toolkit — STRIDE analysis + risk scoring."""
from dataclasses import dataclass, field
from enum import Enum
import math

class STRIDE(Enum):
    SPOOFING = "Spoofing"          # impersonate user/service
    TAMPERING = "Tampering"        # modify data
    REPUDIATION = "Repudiation"    # deny action
    INFORMATION_DISCLOSURE = "InfoDisclosure"
    DENIAL_OF_SERVICE = "DoS"
    ELEVATION_OF_PRIVILEGE = "EoP"

@dataclass
class Threat:
    category: STRIDE
    description: str
    likelihood: int = 3   # 1-5
    impact: int = 3       # 1-5
    mitigation: str = ""

    @property
    def risk_score(self) -> int:
        return self.likelihood * self.impact

    @property
    def risk_level(self) -> str:
        s = self.risk_score
        if s >= 20: return "CRITICAL"
        if s >= 12: return "HIGH"
        if s >= 6:  return "MEDIUM"
        return "LOW"

@dataclass
class Asset:
    name: str
    data_type: str = "confidential"  # public | internal | confidential | restricted
    value: int = 3  # 1-5

@dataclass
class TrustBoundary:
    name: str
    from_zone: str
    to_zone: str
    data_flow: str = ""

class ThreatModel:
    """STRIDE-based threat model for a system component."""

    def __init__(self, component: str):
        self.component = component
        self.assets: list[Asset] = []
        self.boundaries: list[TrustBoundary] = []
        self.threats: list[Threat] = []

    def add_asset(self, name, data_type="confidential", value=3):
        self.assets.append(Asset(name, data_type, value))

    def add_boundary(self, name, from_zone, to_zone, data_flow=""):
        self.boundaries.append(TrustBoundary(name, from_zone, to_zone, data_flow))

    def add_threat(self, category, description, likelihood=3, impact=3, mitigation=""):
        self.threats.append(Threat(category, description, likelihood, impact, mitigation))

    def stride_analysis(self) -> dict:
        """Check which STRIDE categories are covered."""
        covered = {t.category for t in self.threats}
        all_cats = set(STRIDE)
        return {
            "covered": covered,
            "missing": all_cats - covered,
            "coverage_pct": len(covered) / len(all_cats) * 100,
        }

    def risk_matrix(self) -> dict:
        """Group threats by risk level."""
        matrix = {"CRITICAL": [], "HIGH": [], "MEDIUM": [], "LOW": []}
        for t in self.threats:
            matrix[t.risk_level].append(t)
        return matrix

    def prioritized_threats(self) -> list[Threat]:
        """Sort by risk score descending."""
        return sorted(self.threats, key=lambda t: t.risk_score, reverse=True)

    def report(self) -> str:
        lines = [f"# Threat Model: {self.component}", ""]
        lines.append(f"Assets: {len(self.assets)} | Boundaries: {len(self.boundaries)} | Threats: {len(self.threats)}")
        lines.append("")
        lines.append("## Risk Summary")
        for level in ["CRITICAL", "HIGH", "MEDIUM", "LOW"]:
            threats = self.risk_matrix()[level]
            if threats:
                lines.append(f"- {level}: {len(threats)} threats")
        lines.append("")
        lines.append("## Top Threats")
        for t in self.prioritized_threats()[:5]:
            lines.append(f"- [{t.risk_level}] {t.category.value}: {t.description} (L{t.likelihood}×I{t.impact}={t.risk_score})")
            if t.mitigation:
                lines.append(f"  Mitigation: {t.mitigation}")
        return "\n".join(lines)

# ---------- CIA Triad ----------

class CIATriad:
    """Confidentiality, Integrity, Availability assessment."""

    @staticmethod
    def assess_asset(asset: Asset, threats: list[Threat]) -> dict:
        """Assess CIA impact for an asset."""
        cia_impact = {"confidentiality": 0, "integrity": 0, "availability": 0}
        for t in threats:
            if t.category == STRIDE.INFORMATION_DISCLOSURE:
                cia_impact["confidentiality"] = max(cia_impact["confidentiality"], t.impact)
            elif t.category in (STRIDE.TAMPERING, STRIDE.ELEVATION_OF_PRIVILEGE):
                cia_impact["integrity"] = max(cia_impact["integrity"], t.impact)
            elif t.category == STRIDE.DENIAL_OF_SERVICE:
                cia_impact["availability"] = max(cia_impact["availability"], t.impact)
            elif t.category == STRIDE.REPUDIATION:
                cia_impact["integrity"] = max(cia_impact["integrity"], t.impact)
        return cia_impact
