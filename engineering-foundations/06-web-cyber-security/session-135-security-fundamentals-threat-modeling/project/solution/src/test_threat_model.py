import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from threat_model import *

def test_threat_risk_scoring():
    t = Threat(STRIDE.SPOOFING, "fake login", likelihood=4, impact=5)
    assert t.risk_score == 20
    assert t.risk_level == "CRITICAL"

def test_threat_model_stride():
    tm = ThreatModel("user-auth")
    tm.add_threat(STRIDE.SPOOFING, "credential theft", 4, 5, "MFA")
    tm.add_threat(STRIDE.TAMPERING, "data modification", 3, 4, "signing")
    analysis = tm.stride_analysis()
    assert STRIDE.SPOOFING in analysis["covered"]
    assert STRIDE.DENIAL_OF_SERVICE in analysis["missing"]
    assert analysis["coverage_pct"] < 100

def test_risk_matrix():
    tm = ThreatModel("api")
    tm.add_threat(STRIDE.INFORMATION_DISCLOSURE, "data leak", 5, 5)  # CRITICAL
    tm.add_threat(STRIDE.DENIAL_OF_SERVICE, "flood", 2, 2)           # LOW
    matrix = tm.risk_matrix()
    assert len(matrix["CRITICAL"]) == 1
    assert len(matrix["LOW"]) == 1

def test_prioritized_threats():
    tm = ThreatModel("test")
    tm.add_threat(STRIDE.SPOOFING, "low", 1, 1)
    tm.add_threat(STRIDE.ELEVATION_OF_PRIVILEGE, "high", 5, 5)
    tm.add_threat(STRIDE.TAMPERING, "med", 3, 3)
    threats = tm.prioritized_threats()
    assert threats[0].category == STRIDE.ELEVATION_OF_PRIVILEGE
    assert threats[-1].category == STRIDE.SPOOFING

def test_cia_assessment():
    asset = Asset("passwords", "restricted", 5)
    threats = [
        Threat(STRIDE.INFORMATION_DISCLOSURE, "leak", 4, 5),
        Threat(STRIDE.TAMPERING, "modify", 3, 4),
        Threat(STRIDE.DENIAL_OF_SERVICE, "lockout", 2, 3),
    ]
    cia = CIATriad.assess_asset(asset, threats)
    assert cia["confidentiality"] == 5
    assert cia["integrity"] == 4
    assert cia["availability"] == 3

def test_report():
    tm = ThreatModel("checkout")
    tm.add_asset("credit-cards", "restricted", 5)
    tm.add_boundary("internet", "external", "web")
    tm.add_threat(STRIDE.SPOOFING, "MITM", 4, 5, "TLS")
    report = tm.report()
    assert "Threat Model: checkout" in report
    assert "CRITICAL" in report
    assert "MITM" in report
