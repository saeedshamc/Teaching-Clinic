import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from api import *

def test_valid_url():
    assert validate_url("/api/v1/patients") == []
    assert validate_url("/api/v1/patients/42/appointments") == []

def test_invalid_urls():
    issues = validate_url("/api/v1/getPatient")
    assert any("verb" in i for i in issues)
    issues = validate_url("/api/v1/patient_list.json")
    assert any("file_extension" in i for i in issues)
    issues = validate_url("/api/v1/orderItems")
    assert any("camelCase" in i or "underscore" in i for i in issues)

def test_versioned_routing():
    api = VersionedAPI()
    handler, status = api.route("v1", "patients", "GET", item=False)
    assert handler == "patients_get" and status == 200
    # v2 supports PATCH on items
    handler, status = api.route("v2", "patients", "PATCH", item=True)
    assert handler == "patients_item_patch" and status == 200
    # v1 doesn't support PATCH
    handler, status = api.route("v1", "patients", "PATCH", item=True)
    assert status == 405
    # bad version
    handler, status = api.route("v9", "patients", "GET", item=False)
    assert status == 404

def test_version_negotiation():
    api = VersionedAPI()
    assert api.negotiate_version({}, "/api/v2/patients") == "v2"
    assert api.negotiate_version({"Accept-Version": "v2"}, "/api/patients") == "v2"
    assert api.negotiate_version({"X-API-Version": "v1"}, "/api/patients") == "v1"
    assert api.negotiate_version({}, "/api/patients") == "v1"

def test_version_compare():
    assert version_compare("v1", "v2") == -1
    assert version_compare("v10", "v2") == 1
    assert version_compare("v2", "v2") == 0
