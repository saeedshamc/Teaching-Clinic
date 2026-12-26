import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from sdlc_lab import *

def test_sdlc_gates_defined():
    assert len(SECURITY_GATES) == 6
    for phase, gate in SECURITY_GATES.items():
        assert len(gate.checks) >= 4
        assert gate.blocking == True

def test_pass_check():
    mgr = SDLCManager("clinic-app")
    gate = mgr.gates[SDLPhase.REQUIREMENTS]
    assert not mgr.is_gate_passed(SDLPhase.REQUIREMENTS)
    for check in gate.checks:
        mgr.pass_check(SDLPhase.REQUIREMENTS, check[:20])
    assert mgr.is_gate_passed(SDLPhase.REQUIREMENTS)

def test_advance_phase():
    mgr = SDLCManager("test-app")
    assert not mgr.advance_phase()
    for check in mgr.gates[SDLPhase.REQUIREMENTS].checks:
        mgr.pass_check(SDLPhase.REQUIREMENTS, check[:15])
    assert mgr.advance_phase()
    assert mgr.current_phase == SDLPhase.DESIGN

def test_status_report():
    mgr = SDLCManager("report-app")
    mgr.pass_check(SDLPhase.REQUIREMENTS, "Threat model")
    mgr.pass_check(SDLPhase.REQUIREMENTS, "Security requirements")
    report = mgr.status_report()
    assert report["project"] == "report-app"
    assert report["phases"]["requirements"]["passed"] >= 1
    assert report["phases"]["requirements"]["total"] > 0

def test_checklist_generation():
    web = generate_sdlc_checklist("web")
    api = generate_sdlc_checklist("api")
    mobile = generate_sdlc_checklist("mobile")
    assert len(web) >= 10
    assert len(api) > len(web)
    assert len(mobile) > len(web)
    assert any("API" in c for c in api)
    assert any("Certificate" in c for c in mobile)

def test_blocking_gates():
    mgr = SDLCManager("block-test")
    for phase, gate in mgr.gates.items():
        assert gate.blocking == True
