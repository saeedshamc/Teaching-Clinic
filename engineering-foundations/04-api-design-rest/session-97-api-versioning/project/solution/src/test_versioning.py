import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from versioning import *

def make_registry():
    r = VersionRegistry()
    r.register(APIVersion("v1", "2024-01-01"))
    r.register(APIVersion("v2", "2024-06-01", breaking_changes=["patients: PUT → PATCH"]))
    r.register(APIVersion("v3", "2025-01-01", deprecated=True, sunset="Sat, 31 Dec 2025 23:59:59 GMT",
                           breaking_changes=["visits: notes field removed"]))
    return r

def test_registry():
    r = make_registry()
    assert r.latest() == "v3"
    assert r.is_deprecated("v3")
    assert not r.is_deprecated("v2")
    assert r.sunset_date("v3") is not None
    assert set(r.supported()) == {"v1", "v2"}

def test_migration_path():
    r = make_registry()
    changes = r.migration_path("v1", "v3")
    assert "patients: PUT → PATCH" in changes
    assert "visits: notes field removed" in changes
    assert r.migration_path("v2", "v3") == ["visits: notes field removed"]

def test_negotiation():
    supported = ["v1", "v2", "v3"]
    # media type wins
    assert negotiate_version("application/vnd.clinic.v2+json", "/api/v1/p", supported) == "v2"
    # path fallback
    assert negotiate_version("*/*", "/api/v3/patients", supported) == "v3"
    # default = latest
    assert negotiate_version("*/*", "/api/patients", supported) == "v3"
    # unsupported media type falls through
    assert negotiate_version("application/vnd.clinic.v9+json", "/api/p", supported) == "v3"

def test_deprecation_headers():
    r = make_registry()
    h = deprecation_headers(r.get("v3"))
    assert h["Deprecation"] == "true"
    assert "Sunset" in h and "2025" in h["Sunset"]
    assert "deprecation" in h["Link"]
    # non-deprecated → empty
    assert deprecation_headers(r.get("v2")) == {}
