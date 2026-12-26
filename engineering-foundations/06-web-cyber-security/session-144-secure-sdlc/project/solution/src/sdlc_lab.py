"""Secure SDLC toolkit — security gates + checklist automation."""
from dataclasses import dataclass, field
from enum import Enum
import json

class SDLPhase(Enum):
    REQUIREMENTS = "requirements"
    DESIGN = "design"
    IMPLEMENTATION = "implementation"
    TESTING = "testing"
    DEPLOYMENT = "deployment"
    OPERATIONS = "operations"

@dataclass
class SecurityGate:
    phase: SDLPhase
    name: str
    checks: list[str]
    blocking: bool = True  # must pass to proceed
    passed: bool = False

@dataclass
class SDLCProject:
    name: str
    phases: dict = field(default_factory=dict)

# Security gates per phase
SECURITY_GATES = {
    SDLPhase.REQUIREMENTS: SecurityGate(
        phase=SDLPhase.REQUIREMENTS,
        name="Security Requirements",
        checks=[
            "Security requirements documented",
            "Threat model completed",
            "Compliance requirements identified (PCI, HIPAA, GDPR)",
            "Security acceptance criteria defined",
        ],
    ),
    SDLPhase.DESIGN: SecurityGate(
        phase=SDLPhase.DESIGN,
        name="Secure Design Review",
        checks=[
            "Architecture threat model",
            "Security controls identified",
            "Data classification defined",
            "Authentication/authorization design",
            "Crypto requirements specified",
            "Security review signed off",
        ],
    ),
    SDLPhase.IMPLEMENTATION: SecurityGate(
        phase=SDLPhase.IMPLEMENTATION,
        name="Secure Coding",
        checks=[
            "Secure coding guidelines followed",
            "SAST scan passed (no critical/high)",
            "No hardcoded secrets",
            "Input validation on all endpoints",
            "Output encoding for all outputs",
            "Parameterized queries used",
            "Dependencies scanned for CVEs",
            "Code review completed",
        ],
    ),
    SDLPhase.TESTING: SecurityGate(
        phase=SDLPhase.TESTING,
        name="Security Testing",
        checks=[
            "DAST scan completed",
            "Penetration test (if high-risk)",
            "Security test cases passed",
            "OWASP Top 10 checklist reviewed",
            "API security tested (if applicable)",
            "Performance under load tested",
        ],
    ),
    SDLPhase.DEPLOYMENT: SecurityGate(
        phase=SDLPhase.DEPLOYMENT,
        name="Secure Deployment",
        checks=[
            "Production config differs from dev",
            "Secrets in vault/env vars",
            "TLS 1.2+ enforced",
            "Security headers configured",
            "Rate limiting enabled",
            "Monitoring/alerting configured",
            "Backup/DR tested",
        ],
    ),
    SDLPhase.OPERATIONS: SecurityGate(
        phase=SDLPhase.OPERATIONS,
        name="Ongoing Security",
        checks=[
            "Security monitoring active",
            "Incident response plan tested",
            "Regular security reviews scheduled",
            "Dependency updates automated",
            "Security training for team",
            "Vulnerability disclosure process",
        ],
    ),
}

class SDLCManager:
    """Manage security gates through SDLC phases."""

    def __init__(self, project_name: str):
        self.project = SDLCProject(name=project_name)
        self.gates = {phase: SecurityGate(**vars(g)) for phase, g in SECURITY_GATES.items()}
        self.current_phase = SDLPhase.REQUIREMENTS

    def check_gate(self, phase: SDLPhase, check_index: int) -> bool:
        """Mark a check as passed."""
        gate = self.gates[phase]
        if check_index < len(gate.checks):
            return True
        return False

    def pass_check(self, phase: SDLPhase, check_name: str) -> bool:
        """Mark a specific check as passed."""
        gate = self.gates[phase]
        for i, check in enumerate(gate.checks):
            if check_name.lower() in check.lower():
                # Track passed checks
                if not hasattr(gate, "_passed_checks"):
                    gate._passed_checks = set()
                gate._passed_checks.add(i)
                return True
        return False

    def is_gate_passed(self, phase: SDLPhase) -> bool:
        """Check if all checks in a gate are passed."""
        gate = self.gates[phase]
        passed = getattr(gate, "_passed_checks", set())
        return len(passed) >= len(gate.checks)

    def can_proceed(self, phase: SDLPhase) -> bool:
        """Check if project can move to next phase."""
        return self.is_gate_passed(phase)

    def advance_phase(self) -> bool:
        """Advance to next phase if gate passed."""
        phases = list(SDLPhase)
        idx = phases.index(self.current_phase)
        if idx < len(phases) - 1 and self.can_proceed(self.current_phase):
            self.current_phase = phases[idx + 1]
            return True
        return False

    def status_report(self) -> dict:
        """Get overall SDLC security status."""
        report = {"project": self.project.name, "phases": {}}
        for phase, gate in self.gates.items():
            passed = getattr(gate, "_passed_checks", set())
            report["phases"][phase.value] = {
                "name": gate.name,
                "total": len(gate.checks),
                "passed": len(passed),
                "complete": len(passed) >= len(gate.checks),
                "blocking": gate.blocking,
            }
        return report

def generate_sdlc_checklist(project_type: str = "web") -> list[str]:
    """Generate SDLC checklist for project type."""
    base = [
        "Security requirements documented",
        "Threat model completed",
        "Secure design review",
        "SAST scan in CI",
        "DAST scan before release",
        "Dependency audit",
        "Secrets management",
        "Security headers",
        "Rate limiting",
        "Monitoring setup",
    ]
    if project_type == "api":
        base.extend([
            "API security testing",
            "Rate limiting per endpoint",
            "API versioning strategy",
            "Input validation schemas",
        ])
    elif project_type == "mobile":
        base.extend([
            "Certificate pinning",
            "Obfuscation",
            "Secure storage",
            "API key protection",
        ])
    return base
