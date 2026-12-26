import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from authz_lab import *

def test_rbac_permissions():
    doctor = User(1, Role.DOCTOR)
    assert doctor.has_permission("patients:read")
    assert doctor.has_permission("prescriptions:write")
    assert not doctor.has_permission("admin:access")
    patient = User(2, Role.PATIENT)
    assert patient.has_permission("patients:read:self")
    assert not patient.has_permission("patients:read")

def test_rbac_engine():
    engine = RBACEngine()
    engine.assign_role(1, Role.DOCTOR)
    engine.assign_role(1, Role.NURSE)
    assert engine.check(1, "patients:read")
    assert engine.check(1, "vitals:write")
    assert not engine.check(1, "billing:write")
    engine.remove_role(1, Role.NURSE)
    assert not engine.check(1, "vitals:write")
    assert engine.check(1, "patients:read")

def test_abac_engine():
    abac = ABACEngine()
    abac.add_policy(
        "doctor_confidential",
        {
            "user.role": "doctor",
            "user.department": "cardiology",
            "resource.sensitivity": "confidential",
        },
        effect="allow"
    )
    abac.add_policy(
        "deny_restricted",
        {"resource.sensitivity": "restricted", "user.role": lambda r: r != "admin"},
        effect="deny"
    )

    doctor = User(1, Role.DOCTOR, department="cardiology", clearance_level=3)
    patient = User(2, Role.PATIENT, department="", clearance_level=0)

    resource = Resource("r1", "medical_record", sensitivity="confidential", department="cardiology")
    action = Action("read", "medical_record")

    assert abac.evaluate(doctor, action, resource)
    assert not abac.evaluate(patient, action, resource)

    restricted = Resource("r2", "medical_record", sensitivity="restricted")
    assert not abac.evaluate(doctor, action, restricted)

def test_hybrid_authz():
    hybrid = HybridAuthZ()
    hybrid.rbac.assign_role(1, Role.DOCTOR)
    hybrid.abac.add_policy(
        "same_dept",
        {"user.department": "cardiology", "resource.department": "cardiology"},
        effect="allow"
    )

    doctor = User(1, Role.DOCTOR, department="cardiology")
    res1 = Resource("r1", "record", department="cardiology")
    assert hybrid.check(doctor, "records:read", res1)
    res2 = Resource("r2", "record", department="neurology")
    assert not hybrid.check(doctor, "records:read", res2)

def test_detect_authz_issues():
    vuln_code = "def get_patient(): return Patient.objects.get(id=request.args.get('id'))"
    issues = detect_authz_issues(vuln_code)
    assert len(issues) > 0
